import type { ParsedCSSSettings } from '../../types';
import type { Catalog } from '../types';
import { minimal } from './minimal';
import { pdfPlus } from './pdf-plus';

/** Section id in the CSS @settings block -> Japanese texts for that section. */
export const styleCatalogs: Record<string, Catalog> = {
	'minimal-style': minimal,
	'minimal-cards-style': minimal,
	'minimal-advanced': minimal,
	'pdf-plus': pdfPlus,
};

/**
 * Adds Japanese texts next to the English ones, in the same `title.ja` form a
 * theme author would use. IDs, values, defaults and the English texts are not
 * touched, and a translation supplied by the theme itself wins.
 */
export function addStyleTranslations(sections: ParsedCSSSettings[]): void {
	for (const section of sections) {
		const catalog = styleCatalogs[section.id];
		if (!catalog) continue;
		translate(section, 'name', catalog);
		for (const setting of section.settings) {
			translate(setting, 'title', catalog);
			translate(setting, 'description', catalog);
			const { options } = setting as { options?: unknown[] };
			if (!Array.isArray(options)) continue;
			for (const option of options) {
				if (option && typeof option === 'object') {
					translate(option, 'label', catalog);
				}
			}
		}
	}
}

function translate(target: object, field: string, catalog: Catalog): void {
	const record = target as Record<string, unknown>;
	const key = `${field}.ja`;
	const source = record[field];
	if (record[key] || typeof source !== 'string') return;
	const translated = Object.prototype.hasOwnProperty.call(catalog, source)
		? catalog[source]
		: undefined;
	if (typeof translated === 'string') record[key] = translated;
}
