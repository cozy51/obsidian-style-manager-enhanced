import { Setting, setIcon } from 'obsidian';

import { type LanguageSetting, t } from '../i18n';
import type StyleManagerPlugin from '../main';
import type StyleManagerEnhanced from './main';
import { EnhancedKeys } from './settings';

/** Section at the top of the Preferences tab for what this fork adds. */
export function renderEnhancedSettings(
	containerEl: HTMLElement,
	base: StyleManagerPlugin
): void {
	const plugin = base as StyleManagerEnhanced;

	// Same markup as PreferencesTab.renderHeader, so that search and styling work.
	const header = new Setting(containerEl)
		.setName(t('Style Manager Enhanced'))
		.setHeading()
		.setClass('style-manager-settings-tab-title');
	const icon = createSpan({ cls: 'style-manager-settings-tab-icon' });
	setIcon(icon, 'languages');
	header.nameEl.prepend(icon);
	const section = containerEl.createDiv('style-manager-settings-tab-content');

	new Setting(section)
		.setName(t('Display language'))
		.setDesc(t("Language used for this plugin's screens and commands."))
		.addDropdown((dropdown) =>
			dropdown
				.addOption('auto', t('Follow Obsidian'))
				.addOption('ja', '日本語')
				.addOption('en', 'English')
				.setValue(
					(plugin.settingsService.sharedSettings[
						EnhancedKeys.LANGUAGE
					] as string) ?? 'auto'
				)
				.onChange((value) => {
					void plugin.changeLanguage(value as LanguageSetting);
				})
		);

	new Setting(section)
		.setName(t('Import settings'))
		.setDesc(
			t(
				'Copy settings and presets from the original Style Manager. The original settings file is not changed.'
			)
		)
		.addButton((button) =>
			button
				.setButtonText(t('Import...'))
				.onClick(() => void plugin.importFromOriginal())
		);
}
