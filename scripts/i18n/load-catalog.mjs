import esbuild from 'esbuild';
import detectIndent from 'detect-indent';
import { parse } from 'yaml';

async function load(contents) {
	const { outputFiles } = await esbuild.build({
		stdin: { contents, resolveDir: 'src/i18n', loader: 'ts' },
		bundle: true,
		format: 'esm',
		write: false,
	});
	const code = Buffer.from(outputFiles[0].text).toString('base64');
	return import(`data:text/javascript;base64,${code}`);
}

/** The Japanese catalog of the UI, keyed by English source text. */
export const loadCatalog = async () =>
	(await load("export { ja } from './ja';")).ja;

/** Section id -> Japanese catalog of that @settings section. */
export const loadStyleCatalogs = async () =>
	(await load("export { styleCatalogs } from './style-settings';"))
		.styleCatalogs;

/** Parses an @settings block the way CSSParser does (tabs are allowed). */
export function parseSettings(block) {
	const { type, indent } = detectIndent(block);
	return parse(block.replace(/\t/g, type === 'space' ? indent : '    '));
}
