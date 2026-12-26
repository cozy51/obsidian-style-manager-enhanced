import { getLanguage } from 'obsidian';

import { setLang } from '../infrastructure/lang/helpers';
import { ja } from './ja';
import { word } from './ja/words';
import type { Catalog } from './types';

export type Locale = 'en' | 'ja';
export type LanguageSetting = 'auto' | Locale;

// English needs no catalog: the key is the English text.
const catalogs: Record<Locale, Catalog> = { en: {}, ja };

let locale: Locale = 'en';

export function resolveLocale(setting: unknown, obsidianLanguage: string): Locale {
	if (setting === 'en' || setting === 'ja') return setting;
	return /^ja\b/i.test(obsidianLanguage) ? 'ja' : 'en';
}

export function setLanguage(setting: unknown): void {
	const obsidianLanguage = getLanguage();
	locale = resolveLocale(setting, obsidianLanguage);
	// Theme authors can supply more languages than this plugin has (title.de…),
	// so "follow Obsidian" keeps handing them the real Obsidian language.
	setLang(setting === 'en' || setting === 'ja' ? setting : obsidianLanguage);
}

export const getLocale = (): Locale => locale;

/** Translates a single fixed word such as the source type 'Theme'. */
export const translateWord = (text: string): string =>
	locale === 'ja' ? word(text) : text;

/**
 * Translates English source text. The build wraps upstream strings in this
 * function (see scripts/i18n); untranslated text falls back to English.
 */
export function t(source: string, ...args: unknown[]): string {
	const values = args.map(String);
	const catalog = catalogs[locale];
	const text = Object.prototype.hasOwnProperty.call(catalog, source)
		? catalog[source]
		: source;
	if (typeof text === 'function') return text(...values);
	return text.replace(/\{(\d+)\}/g, (match, index: string) =>
		Number(index) < values.length ? values[Number(index)] : match
	);
}
