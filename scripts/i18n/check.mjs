// Compares the strings in src/ with the catalog.
//   node scripts/i18n/check.mjs             untranslated and unused UI strings
//   node scripts/i18n/check.mjs theme.css   untranslated @settings texts in a CSS file
import fs from 'node:fs';
import path from 'node:path';

import { extractStrings, isUpstreamSource } from './extract.mjs';
import { loadCatalog, loadStyleCatalogs, parseSettings } from './load-catalog.mjs';

const problems = [];
const has = (catalog, key) => Object.prototype.hasOwnProperty.call(catalog, key);

/** Words with a capital or a space; excludes ids, paths and constants. */
function looksLikeText(key) {
	const text = key.replace(/\{\d+\}/g, '');
	return (
		/[A-Za-z]{2}/.test(text) &&
		(/[A-Z]/.test(text) || /[a-z]{2} [a-z]/.test(text) || /^\s|\s$/.test(text)) &&
		!/^[A-Z_]+$/.test(text) &&
		!/^([#.a-z]\S*|\S+[_./]\S*)$/.test(text)
	);
}

function checkSources(catalog) {
	const ignored = new Set(
		JSON.parse(fs.readFileSync('scripts/i18n/ignore.json', 'utf8'))
	);
	const used = new Set();
	for (const name of fs.readdirSync('src', { recursive: true })) {
		const file = path.resolve('src', name);
		if (!/\.ts$/.test(file)) continue;
		const code = fs.readFileSync(file, 'utf8');
		if (isUpstreamSource(file)) {
			for (const { key, line, context, atLoad } of extractStrings(file, code)) {
				used.add(key);
				if (atLoad && has(catalog, key)) {
					problems.push(`src/${name}:${line} read at load, make it a function: ${key}`);
				}
				if (looksLikeText(key) && !has(catalog, key) && !ignored.has(key)) {
					problems.push(
						`src/${name}:${line} untranslated (${context}): ${JSON.stringify(key)}`
					);
				}
			}
		} else if (/src[\\/]enhanced[\\/]/.test(file)) {
			for (const [, quote, key] of code.matchAll(
				/\bt\(\s*(['"])((?:(?!\1).)+)\1/g
			)) {
				used.add(key);
				if (!has(catalog, key)) {
					problems.push(`src/${name} untranslated: ${quote}${key}${quote}`);
				}
			}
		}
	}
	for (const key of Object.keys(catalog)) {
		if (!used.has(key)) problems.push(`unused key: ${JSON.stringify(key)}`);
		// A bare lower-case word is most likely an id or a stored value somewhere.
		if (/^[a-z_-]+$/.test(key)) problems.push(`unsafe key: ${key}`);
	}
	for (const key of ignored) {
		if (!used.has(key)) problems.push(`unused ignore entry: ${JSON.stringify(key)}`);
	}
	console.log(`${Object.keys(catalog).length} UI strings`);
}

function checkStyles(file, catalogs) {
	const css = fs.readFileSync(file, 'utf8');
	let count = 0;
	for (const [, block] of css.matchAll(/\/\*!?\s*@settings[\r\n]+?([\s\S]+?)\*\//g)) {
		const section = parseSettings(block);
		const catalog = catalogs[section.id];
		if (!catalog) {
			console.log(`${file}: no catalog for section ${section.id}`);
			continue;
		}
		const texts = [section.name];
		for (const setting of section.settings) {
			texts.push(setting.title, setting.description);
			for (const option of setting.options ?? []) {
				if (option && typeof option === 'object') texts.push(option.label);
			}
		}
		for (const text of texts) {
			if (typeof text !== 'string' || !text) continue;
			count++;
			if (!has(catalog, text)) {
				problems.push(`${file} [${section.id}] untranslated: ${JSON.stringify(text)}`);
			}
		}
	}
	console.log(`${file}: ${count} @settings texts`);
}

const files = process.argv.slice(2);
if (files.length > 0) {
	const catalogs = await loadStyleCatalogs();
	files.forEach((file) => checkStyles(file, catalogs));
} else {
	checkSources(await loadCatalog());
}

if (problems.length > 0) {
	console.error(problems.join('\n'));
	console.error(`${problems.length} problem(s)`);
	process.exit(1);
}
console.log('OK');
