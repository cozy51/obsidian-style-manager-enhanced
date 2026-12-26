import { App, Modal, Setting } from 'obsidian';

import { t } from '../i18n';
import { summarize } from './import';

/** Asks before importing. Resolves to true only if the user selects Import. */
export function confirmImport(
	app: App,
	source: Record<string, unknown>,
	replacesCurrent: boolean
): Promise<boolean> {
	return new Promise((resolve) =>
		new ImportModal(app, source, replacesCurrent, resolve).open()
	);
}

class ImportModal extends Modal {
	private confirmed = false;

	constructor(
		app: App,
		private source: Record<string, unknown>,
		private replacesCurrent: boolean,
		private done: (confirmed: boolean) => void
	) {
		super(app);
	}

	onOpen(): void {
		const { contentEl } = this;
		const { styles, presets } = summarize(this.source);
		this.setTitle(t('Import settings from Style Manager?'));
		contentEl.createEl('p', {
			text: t(
				'Settings from the original plugin were found: {0} style settings and {1} presets.',
				styles,
				presets
			),
		});
		const notes = contentEl.createEl('ul');
		if (this.replacesCurrent) {
			notes.createEl('li', {
				text: t(
					'All current settings and presets of this plugin will be replaced. A safety snapshot (data.json.bak) is created first.'
				),
			});
		}
		notes.createEl('li', {
			text: t(
				'The original settings file is only read. It is never changed or deleted.'
			),
		});
		notes.createEl('li', {
			text: t('Hotkeys are not imported. See the README for how to move them.'),
		});
		if (!this.replacesCurrent) {
			notes.createEl('li', {
				text: t('You can import later under Preferences.'),
			});
		}

		new Setting(contentEl)
			.addButton((button) =>
				button
					.setButtonText(t('Import'))
					.setCta()
					.onClick(() => {
						this.confirmed = true;
						this.close();
					})
			)
			.addButton((button) =>
				button
					.setButtonText(t("Don't import"))
					.onClick(() => this.close())
			);
	}

	onClose(): void {
		this.contentEl.empty();
		this.done(this.confirmed);
	}
}
