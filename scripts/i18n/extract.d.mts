import type { Catalog } from '../../src/i18n/types';

export function extractStrings(path: string, code: string): { key: string }[];
export function translateSource(
	path: string,
	code: string,
	catalog: Catalog,
	importPath: string
): string;
