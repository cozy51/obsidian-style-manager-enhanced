import { Command, Notice } from 'obsidian';

import { type LanguageSetting, setLanguage, t } from '../i18n';
import { addStyleTranslations } from '../i18n/style-settings';
import StyleManagerPlugin from '../main';
import { RefreshLevel } from '../types';
import { Logger } from '../utils/Logger';
import { buildImport, isSameSettings } from './import';
import { confirmImport } from './import-modal';
import {
	ORIGINAL_PLUGIN_ID,
	type OriginalData,
	disableOriginal,
	isOriginalEnabled,
	readOriginalData,
} from './original-plugin';
import { PausedSettingTab } from './paused-tab';
import { EnhancedKeys } from './settings';

const CONFLICT_CHECK_INTERVAL = 2000;

type AppWithReload = {
	plugins?: {
		disablePlugin?(id: string): Promise<void>;
		enablePlugin?(id: string): Promise<unknown>;
	};
};

/**
 * Entry point. Adds the display language, settings import and conflict handling
 * around the original plugin class, which stays as close to upstream as possible.
 */
export default class StyleManagerEnhanced extends StyleManagerPlugin {
	/** The original onload() ran, so its services exist. */
	private started = false;
	private unloaded = false;
	private reloading = false;
	private conflictNotice?: Notice;
	private readonly commands = new Map<string, Command>();

	async onload(): Promise<void> {
		const stored = (await this.loadData()) as Record<string, unknown> | null;
		if (this.unloaded) return;
		setLanguage(stored?.[EnhancedKeys.LANGUAGE]);

		// Both plugins write the theme, snippets and appearance of the vault, so
		// only one of them may run.
		if (isOriginalEnabled(this.app)) {
			this.pause();
			return;
		}

		if (stored) await this.start();
		else this.app.workspace.onLayoutReady(() => void this.firstRun());
	}

	onunload(): void {
		this.unloaded = true;
		this.conflictNotice?.hide();
		if (this.started) super.onunload();
	}

	private async start(): Promise<void> {
		this.started = true;
		// The services exist as soon as the original onload() reaches its first
		// await, and nothing is parsed before that.
		const loading = super.onload();
		const { styleSheetManager } = this;
		const getSettings =
			styleSheetManager.getSettingsFromStyles.bind(styleSheetManager);
		styleSheetManager.getSettingsFromStyles = (): ReturnType<
			typeof getSettings
		> => {
			const result = getSettings();
			addStyleTranslations(result.settingsList);
			return result;
		};
		await loading;
		this.registerInterval(
			window.setInterval(() => {
				if (isOriginalEnabled(this.app)) void this.stepAside();
			}, CONFLICT_CHECK_INTERVAL)
		);
	}

	/** No settings yet: offer to copy the original ones, then start. */
	private async firstRun(): Promise<void> {
		const source = await readOriginalData(this.app);
		if (
			source.status === 'ok' &&
			(await confirmImport(this.app, source.data, false)) &&
			!this.unloaded
		) {
			try {
				await this.saveData(buildImport(source.data, {}));
				new Notice(t('Settings imported from Style Manager.'));
			} catch (e) {
				Logger.error('Style Manager Enhanced | Import failed', e);
				new Notice(t('Settings could not be saved. Nothing was imported.'));
			}
		}
		if (this.unloaded) return;
		await this.start();
		if (this.unloaded) return;
		await this.saveShared({ [EnhancedKeys.IMPORT_HANDLED]: true });
	}

	async importFromOriginal(): Promise<void> {
		const source: OriginalData = await readOriginalData(this.app);
		if (source.status !== 'ok') {
			new Notice(
				source.status === 'missing'
					? t(
							'No settings from the original Style Manager were found in this vault.'
						)
					: t(
							'The original settings file could not be read. Nothing was changed.'
						)
			);
			return;
		}
		const current = this.settingsService.sharedSettings;
		if (isSameSettings(source.data, current)) {
			new Notice(
				t('The settings are already the same as in the original plugin.')
			);
			return;
		}
		if (!(await confirmImport(this.app, source.data, true)) || this.unloaded) {
			return;
		}
		// The original restore path: snapshot, load, save, refresh and report.
		const data = JSON.stringify(buildImport(source.data, current));
		await this.backupService.restoreBackup(data);
	}

	async changeLanguage(language: LanguageSetting): Promise<void> {
		setLanguage(language);
		for (const command of this.commands.values()) {
			this.removeCommand(command.id);
			super.addCommand({ ...command });
		}
		await this.saveShared({ [EnhancedKeys.LANGUAGE]: language });
		this.settingsService.trigger('refresh-status-bar');
		this.settingsService.viewManager.rerenderAll();
		// Re-reads the section names and renames the commands made from them.
		void this.settingsService.refreshService.trigger(RefreshLevel.PARSE_CSS);
	}

	addCommand(command: Command): Command {
		// The build turns `name` into a getter, so each copy is translated anew.
		// Commands for class toggles are rebuilt by the original after a parse.
		if (!command.id.startsWith('class-toggle-')) {
			this.commands.set(command.id, command);
		}
		return super.addCommand({ ...command });
	}

	private pause(): void {
		this.addSettingTab(new PausedSettingTab(this));
		this.conflictNotice = new Notice(
			createFragment((fragment) => {
				fragment.createDiv({
					text: t(
						'Style Manager and Style Manager Enhanced are both enabled. To protect your settings, the Enhanced version is paused. Disable the original to start it.'
					),
				});
				fragment
					.createEl('button', { text: t('Disable the original') })
					.addEventListener('click', () => void this.resolveConflict());
			}),
			0
		);
		this.registerInterval(
			window.setInterval(() => {
				if (!isOriginalEnabled(this.app)) void this.reload();
			}, CONFLICT_CHECK_INTERVAL)
		);
	}

	async resolveConflict(): Promise<void> {
		const disabled = await disableOriginal(this.app);
		new Notice(
			disabled
				? t('Style Manager was disabled.')
				: t(
						'The original plugin could not be disabled. Disable it under Community plugins.'
					)
		);
		if (disabled) await this.reload();
	}

	/** Restarts this plugin to move between the paused and the running state. */
	private async reload(): Promise<void> {
		if (this.reloading || this.unloaded) return;
		this.reloading = true;
		const { plugins } = this.app as unknown as AppWithReload;
		await plugins?.disablePlugin?.(this.manifest.id);
		await plugins?.enablePlugin?.(this.manifest.id);
	}

	/**
	 * The original was enabled while this plugin was running. Both replace the same
	 * Obsidian functions, so the later one has to unload first. Otherwise the
	 * original would later restore the replacements of this stopped plugin.
	 */
	private async stepAside(): Promise<void> {
		if (this.reloading || this.unloaded) return;
		this.reloading = true;
		const { plugins } = this.app as unknown as AppWithReload;
		// Let the original finish loading.
		await new Promise((resolve) => window.setTimeout(resolve, 500));
		if (this.unloaded) return;
		if (!isOriginalEnabled(this.app)) {
			this.reloading = false;
			return;
		}
		await plugins?.disablePlugin?.(ORIGINAL_PLUGIN_ID);
		await plugins?.disablePlugin?.(this.manifest.id);
		await plugins?.enablePlugin?.(ORIGINAL_PLUGIN_ID);
		await plugins?.enablePlugin?.(this.manifest.id);
	}

	private saveShared(values: Record<string, unknown>): Promise<void> {
		return this.settingsService.setSettings(values, {
			silentUI: true,
			target: 'shared',
		});
	}
}
