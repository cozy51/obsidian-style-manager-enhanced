import type { App } from 'obsidian';
import { describe, expect, it, vi } from 'vitest';

import { buildImport, isSameSettings, summarize } from '../enhanced/import';
import {
	disableOriginal,
	isOriginalEnabled,
	readOriginalData,
} from '../enhanced/original-plugin';
import { EnhancedKeys } from '../enhanced/settings';

const source = {
	'minimal-style@@h1-color': '#ff0000',
	'removed-theme@@key': 1,
	_manager_presets: [{ id: 'p', name: 'P', created: 1, data: {} }],
	__devices: { d1: { isIsolateMode: true, isolateSettings: { a: 1 } } },
	__shared_version: 5,
};

describe('import', () => {
	it('copies everything and keeps the display language', () => {
		const result = buildImport(source, { [EnhancedKeys.LANGUAGE]: 'en', x: 1 });
		expect(result).toEqual({
			...source,
			[EnhancedKeys.LANGUAGE]: 'en',
			[EnhancedKeys.IMPORT_HANDLED]: true,
		});
		expect(result.__devices).not.toBe(source.__devices);
	});

	it('finds nothing to do the second time', () => {
		const once = buildImport(source, {});
		expect(isSameSettings(source, { ...once, __shared_version: 99 })).toBe(true);
		expect(isSameSettings(source, { ...once, x: 1 })).toBe(false);
	});

	it('counts what the dialog reports', () => {
		expect(summarize(source)).toEqual({ styles: 2, presets: 1 });
		expect(summarize({ _manager_presets: 'broken' })).toEqual({
			styles: 0,
			presets: 0,
		});
	});
});

describe('original plugin', () => {
	const app = (content?: string, plugins: object = {}) => {
		const adapter = {
			exists: vi.fn(async () => content !== undefined),
			read: vi.fn(async () => content),
		};
		return { vault: { adapter, configDir: '.config' }, plugins } as unknown as App;
	};

	it('reads the settings from the configured folder', async () => {
		const a = app('{"k":1}');
		const read = vi.spyOn(a.vault.adapter, 'read');
		expect(await readOriginalData(a)).toEqual({ status: 'ok', data: { k: 1 } });
		expect(read).toHaveBeenCalledWith(
			'.config/plugins/style-manager/data.json'
		);
	});

	it('reports missing, empty and broken files', async () => {
		expect((await readOriginalData(app())).status).toBe('missing');
		expect((await readOriginalData(app('{}'))).status).toBe('missing');
		for (const text of ['{', '[]', 'null', '1']) {
			expect((await readOriginalData(app(text))).status).toBe('invalid');
		}
	});

	it('sees the original while it is loaded or about to load', async () => {
		expect(isOriginalEnabled(app())).toBe(false);
		expect(
			isOriginalEnabled(app('', { enabledPlugins: new Set(['style-manager']) }))
		).toBe(true);
		const plugins = {
			plugins: { 'style-manager': {} } as Record<string, unknown>,
			disablePluginAndSave: async (id: string) => {
				delete plugins.plugins[id];
			},
		};
		expect(isOriginalEnabled(app('', plugins))).toBe(true);
		expect(await disableOriginal(app('', plugins))).toBe(true);
	});
});
