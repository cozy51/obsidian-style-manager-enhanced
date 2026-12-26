import { App, normalizePath } from 'obsidian';

import { Logger } from '../utils/Logger';

export const ORIGINAL_PLUGIN_ID = 'style-manager';

// Internal API not exposed in the public typings.
type AppWithPlugins = App & {
	plugins?: {
		enabledPlugins?: Set<string>;
		plugins?: Record<string, unknown>;
		disablePluginAndSave?(id: string): Promise<void>;
	};
};

/** True when the original runs, or is enabled and about to be loaded. */
export function isOriginalEnabled(app: App): boolean {
	const plugins = (app as AppWithPlugins).plugins;
	return Boolean(
		plugins?.plugins?.[ORIGINAL_PLUGIN_ID] ||
			plugins?.enabledPlugins?.has(ORIGINAL_PLUGIN_ID)
	);
}

export async function disableOriginal(app: App): Promise<boolean> {
	try {
		await (app as AppWithPlugins).plugins?.disablePluginAndSave?.(
			ORIGINAL_PLUGIN_ID
		);
	} catch (e) {
		Logger.error('Style Manager Enhanced | Could not disable the original', e);
	}
	return !isOriginalEnabled(app);
}

export type OriginalData =
	| { status: 'missing' }
	| { status: 'invalid' }
	| { status: 'ok'; data: Record<string, unknown> };

/** Reads the original plugin's data.json. Never writes to it. */
export async function readOriginalData(app: App): Promise<OriginalData> {
	const { adapter, configDir } = app.vault;
	const path = normalizePath(
		`${configDir}/plugins/${ORIGINAL_PLUGIN_ID}/data.json`
	);
	try {
		if (!(await adapter.exists(path))) return { status: 'missing' };
		const data: unknown = JSON.parse(await adapter.read(path));
		if (typeof data !== 'object' || data === null || Array.isArray(data)) {
			return { status: 'invalid' };
		}
		if (Object.keys(data).length === 0) return { status: 'missing' };
		return { status: 'ok', data: data as Record<string, unknown> };
	} catch {
		return { status: 'invalid' };
	}
}
