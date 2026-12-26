import type { Catalog } from '../types';

/** Enhanced版で追加した文字列。 */
export const enhanced: Catalog = {
	'Style Manager Enhanced': 'Style Manager Enhanced',
	'Display language': '表示言語',
	"Language used for this plugin's screens and commands.": 'このプラグインの画面とコマンド名に使用する言語を選択します。',
	'Follow Obsidian': 'Obsidianの言語設定に従う',
	'Import settings': '設定のインポート',
	'Copy settings and presets from the original Style Manager. The original settings file is not changed.': 'オリジナルのStyle Managerから、設定とプリセットをコピーします。オリジナルの設定ファイルは変更しません。',
	'Import...': 'インポート…',
	'Import settings from Style Manager?': 'Style Managerの設定をインポートしますか？',
	'Settings from the original plugin were found: {0} style settings and {1} presets.': 'オリジナル版の設定が見つかりました（スタイル設定 {0}件、プリセット {1}件）。',
	'All current settings and presets of this plugin will be replaced. A safety snapshot (data.json.bak) is created first.': '現在のこのプラグインの設定とプリセットは、すべて置き換えられます。置き換える前に、スナップショット（data.json.bak）を作成します。',
	'The original settings file is only read. It is never changed or deleted.': 'オリジナルの設定ファイルは読み取るだけで、変更や削除はしません。',
	'Hotkeys are not imported. See the README for how to move them.': 'ホットキーはインポートされません。移行手順はREADMEをご覧ください。',
	'You can import later under Preferences.': 'あとからでも、「環境設定」タブでインポートできます。',
	"Don't import": 'インポートしない',
	'Settings imported from Style Manager.': 'Style Managerの設定をインポートしました。',
	'The settings are already the same as in the original plugin.': 'オリジナル版の設定とすでに同じ内容です。',
	'No settings from the original Style Manager were found in this vault.': 'この保管庫には、オリジナルのStyle Managerの設定がありません。',
	'The original settings file could not be read. Nothing was changed.': 'オリジナルの設定ファイルを読み取れませんでした。設定は変更していません。',
	'Settings could not be saved. Nothing was imported.': '設定を保存できなかったため、インポートを中止しました。',
	'Style Manager and Style Manager Enhanced are both enabled. To protect your settings, the Enhanced version is paused. Disable the original to start it.': 'Style ManagerとStyle Manager Enhancedの両方が有効です。設定を守るため、Enhanced版を停止しています。オリジナル版を無効にすると動作を開始します。',
	'Conflict with the original plugin': 'オリジナル版と競合しています',
	'Disable the original': 'オリジナル版を無効にする',
	'Style Manager was disabled.': 'Style Managerを無効にしました。',
	'The original plugin could not be disabled. Disable it under Community plugins.': 'オリジナル版を無効にできませんでした。「コミュニティプラグイン」で無効にしてください。',
};
