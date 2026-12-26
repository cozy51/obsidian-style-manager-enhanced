import type { Catalog } from '../types';
import { commands } from './commands';
import { components } from './components';
import { enhanced } from './enhanced';
import { modals } from './modals';
import { parser } from './parser';
import { preferences } from './preferences';
import { services } from './services';
import { tabs } from './tabs';

/** Japanese catalog. Anything missing here is shown in English. */
export const ja: Catalog = {
	...services,
	...commands,
	...parser,
	...components,
	...modals,
	...tabs,
	...preferences,
	...enhanced,
};
