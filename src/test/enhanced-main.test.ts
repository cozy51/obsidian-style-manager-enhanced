import type { App } from 'obsidian';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../main', () => ({
	default: class {
		constructor(
			public app: App,
			public manifest: { id: string }
		) {}
		styleSheetManager = {
			getSettingsFromStyles: (): object => ({ settingsList: [], parseLogs: [] }),
		};
		async onload(): Promise<void> {}
		onunload(): void {}
		registerInterval(): void {}
		loadData = async (): Promise<object> => ({ a: 1 });
	},
}));
vi.mock('../enhanced/import-modal', () => ({ confirmImport: vi.fn() }));
vi.mock('../enhanced/paused-tab', () => ({ PausedSettingTab: class {} }));

describe('conflict with the original plugin', () => {
	beforeEach(() => void vi.useFakeTimers());
	afterEach(() => void vi.useRealTimers());

	it('unloads the plugin that patched Obsidian last first', async () => {
		const { default: Enhanced } = await import('../enhanced/main');
		const calls: string[] = [];
		const enabledPlugins = new Set<string>();
		const app = {
			plugins: {
				enabledPlugins,
				disablePlugin: async (id: string): Promise<void> => void calls.push(`-${id}`),
				enablePlugin: async (id: string): Promise<void> => void calls.push(`+${id}`),
			},
		};
		const plugin = new Enhanced(
			app as unknown as App,
			{ id: 'enhanced' } as never
		);
		await plugin.onload();
		await vi.advanceTimersByTimeAsync(5000);
		expect(calls).toEqual([]);

		enabledPlugins.add('style-manager');
		await vi.advanceTimersByTimeAsync(6000);
		expect(calls).toEqual([
			'-style-manager',
			'-enhanced',
			'+style-manager',
			'+enhanced',
		]);
	});
});
