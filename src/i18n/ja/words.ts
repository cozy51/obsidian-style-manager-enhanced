/** Helpers for arguments that upstream builds from fixed English words. */
const WORDS: Record<string, string> = {
	theme: 'テーマ',
	plugin: 'プラグイン',
	snippet: 'スニペット',
	style: 'スタイル',
	unknown: '不明な種類',
	light: 'ライト',
	dark: 'ダーク',
	system: 'システムに合わせる',
	enabled: '有効',
	disabled: '無効',
	pass: '合格',
	fail: '不合格',
	shared: '共有モード',
	isolate: '分離モード',
	'active theme': '使用中のテーマ',
	appearance: '外観',
	'color accent': 'アクセントカラー',
	snippets: 'スニペット',
	fonts: 'フォント',
};

/** Translates a known English word and leaves anything else alone. */
export const word = (text: string): string =>
	WORDS[text.trim().toLowerCase()] ?? text;

const DAYS: Record<string, string> = {
	Sun: '日',
	Mon: '月',
	Tue: '火',
	Wed: '水',
	Thu: '木',
	Fri: '金',
	Sat: '土',
};

/** 'Monday' or 'Mon' -> '月' */
export const day = (text: string): string => DAYS[text.slice(0, 3)] ?? text;

const MONTHS = 'JanFebMarAprMayJunJulAugSepOctNovDec';

/** 'January' -> '1' */
export const month = (text: string): string => {
	const index = MONTHS.indexOf(text.slice(0, 3));
	return index < 0 ? text : String(index / 3 + 1);
};

/** '9:05 PM' -> '21:05' */
export const time = (text: string): string => {
	const match = /^(\d+):(\d+)\s*([AP])M$/i.exec(text.trim());
	if (!match) return text;
	const hour = (Number(match[1]) % 12) + (/p/i.test(match[3]) ? 12 : 0);
	return `${hour}:${match[2]}`;
};
