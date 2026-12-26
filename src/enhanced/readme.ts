import { getLocale } from '../i18n';
import { README_CONTENT } from '../ui/views/ReadmeContent';
import { README_JA_CONTENT } from './ReadmeJaContent';

/** Text for "Show readme": Japanese guide, or the original README. */
export const getReadme = (): string =>
	getLocale() === 'ja' ? README_JA_CONTENT : README_CONTENT;
