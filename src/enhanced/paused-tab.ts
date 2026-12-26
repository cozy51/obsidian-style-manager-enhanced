import { PluginSettingTab, Setting } from 'obsidian';

import { t } from '../i18n';
import type StyleManagerEnhanced from './main';

/** Shown instead of the normal settings while the original plugin is enabled. */
export class PausedSettingTab extends PluginSettingTab {
	constructor(private enhanced: StyleManagerEnhanced) {
		super(enhanced.app, enhanced);
	}

	display(): void {
		this.containerEl.empty();
		new Setting(this.containerEl)
			.setName(t('Conflict with the original plugin'))
			.setDesc(
				t(
					'Style Manager and Style Manager Enhanced are both enabled. To protect your settings, the Enhanced version is paused. Disable the original to start it.'
				)
			)
			.addButton((button) =>
				button
					.setButtonText(t('Disable the original'))
					.setCta()
					.onClick(() => void this.enhanced.resolveConflict())
			);
	}
}
