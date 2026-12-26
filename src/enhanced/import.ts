import { DataUtils } from '../utils/CommonUtils';
import { EnhancedKeys } from './settings';

type Data = Record<string, unknown>;

// Bookkeeping that differs between two otherwise identical files.
const IGNORED_KEYS: readonly string[] = [
	'__shared_version',
	...Object.values(EnhancedKeys),
];

const comparable = (data: Data): string =>
	DataUtils.getCanonicalString(
		Object.fromEntries(
			Object.entries(data).filter(([key]) => !IGNORED_KEYS.includes(key))
		)
	);

export const isSameSettings = (a: Data, b: Data): boolean =>
	comparable(a) === comparable(b);

/** The original data as it is, plus the keys this fork keeps for itself. */
export function buildImport(source: Data, current: Data): Data {
	const result = structuredClone(source);
	const language = current[EnhancedKeys.LANGUAGE];
	if (language !== undefined) result[EnhancedKeys.LANGUAGE] = language;
	result[EnhancedKeys.IMPORT_HANDLED] = true;
	return result;
}

export function summarize(source: Data): { styles: number; presets: number } {
	const presets = source._manager_presets;
	return {
		styles: Object.keys(source).filter((key) => key.includes('@@')).length,
		presets: Array.isArray(presets) ? presets.length : 0,
	};
}
