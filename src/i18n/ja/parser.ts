import type { Catalog } from '../types';

/**
 * CSS解析ログ。画面側が '…' で囲まれた設定IDをリンクに置き換えるので、
 * 引用符と先頭の識別コードは原文のまま残す。
 */
export const parser: Catalog = {
	"INVALID_HEADING_LEVEL: Heading '{0}' has invalid level ({1}), falling back to {2}": "INVALID_HEADING_LEVEL：見出し '{0}' のレベル（{1}）が無効なため、{2} を使用します",
	"MISSING_DEFAULT: Class multi toggle '{0}' missing default, falling back to empty string": "MISSING_DEFAULT：クラスの選択 '{0}' に初期値がないため、空の文字列を使用します",
	"INVALID_DEFAULT: Class multi toggle '{0}' default is not a string, falling back to empty string": "INVALID_DEFAULT：クラスの選択 '{0}' の初期値が文字列ではないため、空の文字列を使用します",
	"MISSING_DEFAULT: Class toggle '{0}' missing default, falling back to false": "MISSING_DEFAULT：クラスの切り替え '{0}' に初期値がないため、false を使用します",
	"INVALID_DEFAULT: Class toggle '{0}' default is not boolean, falling back to false": "INVALID_DEFAULT：クラスの切り替え '{0}' の初期値が真偽値ではないため、false を使用します",
	"MISSING_ALLOW_EMPTY: Class select '{0}' missing allowEmpty, falling back to false": "MISSING_ALLOW_EMPTY：クラスの選択 '{0}' に allowEmpty がないため、false を使用します",
	"MISSING_DEFAULT: Class select '{0}' missing or empty default and allowEmpty is false": "MISSING_DEFAULT：クラスの選択 '{0}' に初期値がなく、allowEmpty が false です",
	"INVALID_DEFAULT: Class select '{0}' default ({1}) is not a string, no variable will be generated": "INVALID_DEFAULT：クラスの選択 '{0}' の初期値（{1}）が文字列ではないため、変数を生成しません",
	"MISSING_DEFAULT: Variable text '{0}' missing default, falling back to '#'": "MISSING_DEFAULT：文字の変数 '{0}' に初期値がないため、'#' を使用します",
	"INVALID_DEFAULT: Variable text '{0}' default ({1}) is not a string, falling back to '#'": "INVALID_DEFAULT：文字の変数 '{0}' の初期値（{1}）が文字列ではないため、'#' を使用します",
	"MISSING_DEFAULT: Variable number '{0}' missing default, falling back to '#'": "MISSING_DEFAULT：数値の変数 '{0}' に初期値がないため、'#' を使用します",
	"INVALID_DEFAULT: Variable number '{0}' default ({1}) is invalid, falling back to '#'": "INVALID_DEFAULT：数値の変数 '{0}' の初期値（{1}）が無効なため、'#' を使用します",
	"MISSING_SLIDER_FIELDS: Slider '{0}' missing fields, using defaults": "MISSING_SLIDER_FIELDS：スライダー '{0}' に不足している項目があるため、初期値を使用します",
	"INVALID_NUMBER: Slider '{0}' min ({1}) is invalid, falling back to 0": "INVALID_NUMBER：スライダー '{0}' の最小値（{1}）が無効なため、0 を使用します",
	"INVALID_NUMBER: Slider '{0}' max ({1}) is invalid, falling back to 100": "INVALID_NUMBER：スライダー '{0}' の最大値（{1}）が無効なため、100 を使用します",
	"INVALID_NUMBER: Slider '{0}' step ({1}) is invalid, falling back to 1": "INVALID_NUMBER：スライダー '{0}' の刻み幅（{1}）が無効なため、1 を使用します",
	"INVALID_SLIDER_RANGE: Slider '{0}' min > max, swapped values": "INVALID_SLIDER_RANGE：スライダー '{0}' の最小値が最大値より大きいため、入れ替えました",
	"INVALID_SLIDER_STEP: Slider '{0}' step <= 0, falling back to 1": "INVALID_SLIDER_STEP：スライダー '{0}' の刻み幅が0以下のため、1 を使用します",
	"MISSING_DEFAULT: Slider '{0}' missing default, falling back to '#'": "MISSING_DEFAULT：スライダー '{0}' に初期値がないため、'#' を使用します",
	"INVALID_SLIDER_DEFAULT: Slider '{0}' default ({1}) is invalid, falling back to '#'": "INVALID_SLIDER_DEFAULT：スライダー '{0}' の初期値（{1}）が無効なため、'#' を使用します",
	"INVALID_SLIDER_DEFAULT: Slider '{0}' default ({1}) out of bounds, clamped to {2}": "INVALID_SLIDER_DEFAULT：スライダー '{0}' の初期値（{1}）が範囲外のため、{2} に調整しました",
	"{0}: Color '{1}' format invalid, falling back to 'hex'": "{0}：色 '{1}' の形式が無効なため、'hex' を使用します",
	"{0}: Alt color format invalid for '{1}', falling back to 'hex'": "{0}：色 '{1}' の代替形式が無効なため、'hex' を使用します",
	"MISSING_DEFAULT: Variable color '{0}' missing default value, falling back to '{1}'": "MISSING_DEFAULT：色の変数 '{0}' に初期値がないため、'{1}' を使用します",
	"INVALID_DEFAULT: Variable color '{0}' default is not a string, falling back to '{1}'": "INVALID_DEFAULT：色の変数 '{0}' の初期値が文字列ではないため、'{1}' を使用します",
	"INVALID_DEFAULT: Variable color '{0}' default ({1}) is invalid, falling back to '{2}'": "INVALID_DEFAULT：色の変数 '{0}' の初期値（{1}）が無効なため、'{2}' を使用します",
	"{0}: Themed color '{1}' format invalid, falling back to 'hex'": "{0}：明暗別の色 '{1}' の形式が無効なため、'hex' を使用します",
	"MISSING_THEMED_COLOR_FIELD: Themed color '{0}' missing {1}, falling back to '{2}'": "MISSING_THEMED_COLOR_FIELD：明暗別の色 '{0}' に {1} がないため、'{2}' を使用します",
	"INVALID_DEFAULT: Themed color '{0}' {1} is not a string, falling back to '{2}'": "INVALID_DEFAULT：明暗別の色 '{0}' の {1} が文字列ではないため、'{2}' を使用します",
	"INVALID_DEFAULT: Themed color '{0}' {1} ({2}) is invalid, falling back to '{3}'": "INVALID_DEFAULT：明暗別の色 '{0}' の {1}（{2}）が無効なため、'{3}' を使用します",
	"MISSING_DEFAULT: Variable select '{0}' missing default, falling back to '#'": "MISSING_DEFAULT：変数の選択 '{0}' に初期値がないため、'#' を使用します",
	"INVALID_DEFAULT: Variable select '{0}' default ({1}) is not a string, falling back to '#'": "INVALID_DEFAULT：変数の選択 '{0}' の初期値（{1}）が文字列ではないため、'#' を使用します",
	"MISSING_GRADIENT_FIELDS: Gradient '{0}' missing fields, using fallbacks": "MISSING_GRADIENT_FIELDS：グラデーション '{0}' に不足している項目があるため、代わりの値を使用します",
	"INVALID_NUMBER: Gradient '{0}' pad ({1}) is invalid, falling back to 0": "INVALID_NUMBER：グラデーション '{0}' の桁数（{1}）が無効なため、0 を使用します",
	"INVALID_GRADIENT_STEP: Gradient '{0}' step <= 0, falling back to 1": "INVALID_GRADIENT_STEP：グラデーション '{0}' の刻み幅が0以下のため、1 を使用します",
};
