import { afterEach, describe, expect, it } from 'vitest';

import {
	extractStrings,
	translateSource,
} from '../../scripts/i18n/extract.mjs';
import styleSheetManager from '../core/css/StyleSheetManager.ts?raw';
import { resolveLocale, setLanguage, t } from '../i18n';
import { ja } from '../i18n/ja';
import { addStyleTranslations, styleCatalogs } from '../i18n/style-settings';
import { ParsedCSSSettings } from '../types';
import { getOptionLabel, getSectionName, getTitle } from '../utils/CommonUtils';

const placeholders = (text: string) =>
	[...new Set(text.match(/\{\d+\}/g) ?? [])].sort();

afterEach(() => setLanguage('en'));

describe('language', () => {
	it('follows Obsidian unless a language is chosen', () => {
		expect(resolveLocale('auto', 'ja')).toBe('ja');
		expect(resolveLocale(undefined, 'ja-JP')).toBe('ja');
		expect(resolveLocale('auto', 'de')).toBe('en');
		expect(resolveLocale('en', 'ja')).toBe('en');
		expect(resolveLocale('broken', 'en')).toBe('en');
	});

	it('falls back to English for anything untranslated', () => {
		setLanguage('ja');
		expect(t('Brand new text {0}', 'x')).toBe('Brand new text x');
		expect(t('constructor')).toBe('constructor');
	});

	it('keeps the English text identical to upstream', () => {
		expect(t('Applied {0} preset{1}{2}.', 2, 's', '')).toBe(
			'Applied 2 presets.'
		);
	});

	it('does not re-expand placeholders found in arguments', () => {
		setLanguage('ja');
		expect(t('Exported to vault: {0}', '{0}.json')).toContain('{0}.json');
	});
});

describe('Japanese catalog', () => {
	it('uses every placeholder of the source text', () => {
		for (const [source, text] of Object.entries(ja)) {
			// Plural endings are the only arguments a translation may drop.
			if (typeof text !== 'string' || /\w\{\d\}/.test(source)) continue;
			expect(placeholders(text), source).toEqual(placeholders(source));
		}
	});

	it('translates words, dates and counts passed as arguments', () => {
		setLanguage('ja');
		expect(t('Isolate mode {0}', 'enabled')).toBe('分離モードを有効にしました');
		expect(t('WEEKLY | {0} at {1}', 'Monday', '9:05 PM')).toBe(
			'毎週｜月曜日 21:05'
		);
		expect(
			t('{0} {1}, {2} {3}. {4}:{5} {6}', 'December', 5, 2026, 'Sat', 12, '00', 'AM')
		).toBe('2026年12月5日（土）0:00');
		expect(t('{0} {1}', 3, 'snippets')).toBe('スニペット 3件');
		expect(t('{0} {1}', 1, 'preset')).toBe('プリセット 1件');
		expect(t('{0} {1}', 'My bundle', '2')).toBe('My bundle 2');
		expect(
			t('Reset {0} to default in {1} mode.', 'active theme, fonts', 'shared')
		).toBe('共有モードの使用中のテーマ、フォントを初期値に戻しました。');
	});

	it('keeps quoted ids in parser messages, which the log viewer links', () => {
		for (const [source, text] of Object.entries(ja)) {
			if (!/^[A-Z]+_[A-Z_]+:/.test(source)) continue;
			expect(text, source).toContain("'{0}'");
		}
	});
});

describe('build-time translation', () => {
	const run = (code: string): string =>
		translateSource(
			'/src/x.ts',
			code,
			{ Save: '保存', 'By {0}': '{0}作', Theme: 'テーマ' },
			'./i18n'
		);

	it('wraps UI text and keeps nested expressions', () => {
		expect(run("b.setText(ok ? 'Save' : `By ${a}`)")).toContain(
			'b.setText(ok ? __t("Save") : __t("By {0}", (a)))'
		);
	});

	it('leaves identifiers, comparisons and logs alone', () => {
		for (const code of [
			"if (type === 'Theme') run();",
			"const a = { type: 'Theme' };",
			"Logger.log('Save');",
			"el.addClass('Save');",
			"drop.addOption('Save', x);",
		]) {
			expect(run(code)).toBe(code);
		}
	});

	it('reads text of long-lived objects at display time', () => {
		expect(run("const A = { label: 'Save' };")).toContain(
			'get label() { return __t("Save"); }'
		);
		expect(run("p.addCommand({ id: 'a', name: 'Save' });")).toContain(
			'get name() { return __t("Save"); }'
		);
		expect(run("function f() { return { label: 'Save' }; }")).toContain(
			'label: __t("Save")'
		);
	});

	it('never touches the source type values of StyleSheetManager', () => {
		const strings = extractStrings('x.ts', styleSheetManager);
		expect(strings.map(({ key }) => key)).toContain('Theme');
		expect(strings.filter(({ key }) => key in ja)).toEqual([]);
	});
});

describe('style settings', () => {
	const section = () =>
		({
			id: 'minimal-style',
			name: 'Minimal Cards',
			settings: [
				{ id: 'a', type: 'heading', title: 'Interface colors' },
				{
					id: 'b',
					type: 'class-select',
					title: 'Brand new option',
					options: ['x', { label: 'Hidden', value: 'hide' }],
				},
				{ id: 'c', type: 'heading', title: 'Text', 'title.ja': 'テーマ側の訳' },
			],
		}) as unknown as ParsedCSSSettings;

	it('adds texts without changing ids, values or English texts', () => {
		const original = section();
		const translated = section();
		addStyleTranslations([translated]);
		setLanguage('ja');
		expect(getSectionName(translated)).toBe('Minimal カード表示');
		expect(translated.settings.map(getTitle)).toEqual([
			'画面の色',
			'Brand new option',
			'テーマ側の訳',
		]);
		const { options } = translated.settings[1] as unknown as {
			options: [string, { label: string; value: string }];
		};
		expect(getOptionLabel(options[1])).toBe('非表示');
		expect(translated).toMatchObject(original);
		setLanguage('en');
		expect(getSectionName(translated)).toBe('Minimal Cards');
		expect(getOptionLabel(options[1])).toBe('Hidden');
	});

	it('ignores sections it has no catalog for', () => {
		const other = { ...section(), id: 'other-theme' };
		addStyleTranslations([other]);
		expect(other).toEqual({ ...section(), id: 'other-theme' });
	});

	it('has only plain translations', () => {
		for (const catalog of Object.values(styleCatalogs)) {
			for (const text of Object.values(catalog)) {
				expect(typeof text).toBe('string');
				expect(text).not.toBe('');
			}
		}
	});
});
