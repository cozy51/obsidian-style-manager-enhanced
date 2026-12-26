import fs from 'node:fs/promises';
import path from 'node:path';

import { isUpstreamSource, translateSource } from './extract.mjs';
import { loadCatalog } from './load-catalog.mjs';

/** Translates upstream sources while bundling, so they need no edits. */
export const translatePlugin = {
	name: 'translate-upstream',
	setup(build) {
		let catalog;
		build.onStart(async () => {
			catalog = await loadCatalog();
		});
		build.onLoad({ filter: /\.ts$/ }, async (args) => {
			if (!isUpstreamSource(args.path)) return undefined;
			const code = await fs.readFile(args.path, 'utf8');
			return {
				loader: 'ts',
				contents: translateSource(
					args.path,
					code,
					catalog,
					path.resolve('src/i18n/index.ts')
				),
			};
		});
	},
};
