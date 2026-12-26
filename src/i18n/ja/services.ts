import type { Catalog } from '../types';
import { day, month, time, word } from './words';

/** 通知、エラー、バックアップ、スケジュールなど、画面部品以外の文字列。 */
export const services: Catalog = {
	// バックアップと復元
	'Safety snapshot created (data.json.bak)': '安全用のスナップショットを作成しました（data.json.bak）',
	'Failed to create snapshot.': 'スナップショットを作成できませんでした。',
	'Restore completed successfully.': '復元が完了しました。',
	'Restore failed: {0}': '復元できませんでした：{0}',
	'Unknown error': '不明なエラー',
	'Backup saved: {0}': 'バックアップを保存しました：{0}',
	'Invalid backup file: The file appears to be a preset bundle file.': 'バックアップファイルではありません。プリセットのバンドルファイルのようです。',
	'Invalid backup file: The file is missing the shared_locker_manifest.json signature.': 'バックアップファイルではありません。shared_locker_manifest.json が見つかりません。',
	'Could not find valid settings data in the backup.': 'バックアップの中に有効な設定データが見つかりませんでした。',
	'Invalid backup file: This appears to be a preset file.': 'バックアップファイルではありません。プリセットファイルのようです。',
	'Invalid bundle: No preset data found.': 'バンドルファイルにプリセットのデータが見つかりません。',

	// 端末と分離モード
	'New Device ID established: {0}': '新しい端末IDを設定しました：{0}',
	'Isolate identity reset. Old ID {0} removed.': '端末IDをリセットし、以前のID「{0}」を削除しました。',
	'Locker for {0} permanently removed.': '「{0}」の端末専用設定を完全に削除しました。',
	'Isolate mode {0}': (state) => `分離モードを${word(state)}にしました`,
	'Isolate settings have been reset to a fresh shared snapshot.': '端末専用設定を、現在の共有設定の内容で作り直しました。',
	'Isolated styles pushed to shared locker.': '端末専用設定のスタイルを共有設定に反映しました。',

	// 設定の読み込みと同期
	'Style Manager: Recovered settings from backup': 'Style Manager：バックアップから設定を復旧しました',
	'Style Manager | Warning: Settings file is missing and backup recovery failed. Save disabled.': 'Style Manager｜警告：設定ファイルが見つからず、バックアップからも復旧できませんでした。設定の保存を停止しています。',
	'Style Manager | Warning: Settings file appears empty. Save disabled.': 'Style Manager｜警告：設定ファイルが空のようです。設定の保存を停止しています。',
	'Style Manager: Styles shared ({0})': 'Style Manager：スタイルを同期しました（{0}）',
	'Style Manager synchronized with shared locker.': 'Style Managerを共有設定と同期しました。',
	'Reset {0} to default in {1} mode.': (items, mode) =>
		`${word(mode)}の${items.split(', ').map(word).join('、')}を初期値に戻しました。`,

	// プリセット
	'Import': 'インポート',
	'Error analyzing {0}. {1}': '「{0}」を解析できませんでした。{1}',
	'Invalid preset file. This file appears to be a backup or configuration file..': 'プリセットファイルではありません。バックアップまたは設定ファイルのようです。',
	'Error backing up preset "{0}".': 'プリセット「{0}」をバックアップできませんでした。',
	'Exported to vault: {0}': '保管庫にエクスポートしました：{0}',
	'Failed to export to vault. Check console for details.': '保管庫にエクスポートできませんでした。詳細はコンソールを確認してください。',
	'Saved preset: {0}': 'プリセットを保存しました：{0}',
	'Merged current styles into preset: {0}': '現在のスタイルをプリセットに統合しました：{0}',
	'Applied {0} preset{1}{2}.': (count, _s, isolated) =>
		`${count}件のプリセットを適用しました${isolated}。`,
	' (isolated)': '（端末専用）',
	'Applied {0}.': '「{0}」を適用しました。',
	'Failed to apply presets.': 'プリセットを適用できませんでした。',
	'Do you want to merge these presets with your current settings, or overwrite them?': '現在の設定にプリセットの内容を統合しますか？それとも現在の設定を上書きしますか？',
	'Do you want to merge with your current settings, or overwrite them?': '現在の設定に統合しますか？それとも現在の設定を上書きしますか？',
	'Apply to shared locker': '共有設定に適用',
	'the shared locker': '共有設定',
	'Apply to this device (isolate)': 'この端末に適用（端末専用設定）',
	'this device': 'この端末',
	'Apply to {0}': '「{0}」に適用',
	'Apply to other device (isolate)': 'ほかの端末に適用（端末専用設定）',
	'the other device': 'ほかの端末',
	'Are you sure you want to apply {0} to {1}? {2}': '{0}を{1}に適用しますか？{2}',
	'the selected presets': '選択したプリセット',
	'the preset "{0}"': 'プリセット「{0}」',
	'Overwrite': '上書き',
	'Merge': '統合',
	'Default': '標準',

	// スケジュール
	'ONE-TIME | {0}': '1回のみ｜{0}',
	'DAILY | {0}': (at) => `毎日｜${time(at)}`,
	'WEEKLY | {0} at {1}': (weekday, at) => `毎週｜${day(weekday)}曜日 ${time(at)}`,
	'{0} {1}, {2} {3}. {4}:{5} {6}': (mon, date, year, weekday, hour, minute, half) =>
		`${year}年${month(mon)}月${date}日（${day(weekday)}）${time(`${hour}:${minute} ${half}`)}`,
	'Unknown schedule': '不明なスケジュール',
	'Conflict with preset "{0}" at {1}': 'プリセット「{0}」と日時が重なっています（{1}）',
	'Executing scheduled preset: {0}': 'スケジュールしたプリセットを適用しています：{0}',

	// スニペットとテーマのファイル操作
	'Source snippet file not found.': '元のスニペットファイルが見つかりません。',
	'A snippet named "{0}" already exists.': '「{0}」という名前のスニペットはすでにあります。',
	'Created theme: {0}': 'テーマを作成しました：{0}',
	'Deleted theme: {0}': 'テーマを削除しました：{0}',
	'Duplicated theme to: {0}': 'テーマを複製しました：{0}',
	'Updated manifest for: {0}': 'マニフェストを更新しました：{0}',
	'Theme directory already exists: {0}': 'テーマのフォルダーがすでにあります：{0}',
	'Theme directory does not exist: {0}': 'テーマのフォルダーがありません：{0}',
	'Source theme does not exist: {0}': '元のテーマがありません：{0}',
	'Target theme already exists: {0}': '同じ名前のテーマがすでにあります：{0}',
	'Theme directory not found: {0}': 'テーマのフォルダーが見つかりません：{0}',
	'Target theme directory already exists: {0}': '変更後の名前のテーマフォルダーがすでにあります：{0}',
	'Manifest not found for theme: {0}': 'テーマのマニフェストが見つかりません：{0}',

	// 補助ツール
	' CSS Box outline color set to {0}': 'CSSボックスの枠線の色を {0} に設定しました',
	'Freeze Obsidian delay set to {0}s': 'Obsidianを一時停止するまでの時間を{0}秒に設定しました',
	'Chrome Version: {0}': 'Chromeのバージョン：{0}',
	'Node Version: {0}': 'Nodeのバージョン：{0}',
	'Electron Version: {0}': 'Electronのバージョン：{0}',
	'Accent color {0} copied to clipboard': 'アクセントカラー {0} をクリップボードにコピーしました',
	'No accent color set': 'アクセントカラーが設定されていません',
	'⚠ Will freeze Obsidian in {0}s': '⚠ {0}秒後にObsidianを一時停止します',
	'I am a test notice. 👋 \nI will stay here until you click me.': 'テスト用の通知です。👋 \nクリックするまで表示されます。',

	// 入力チェック
	'This field is required': '必須項目です',
	'Version must follow x.y or x.y.z format': 'バージョンは x.y または x.y.z の形式で入力してください',
	'Please enter a valid URL': '有効なURLを入力してください',
};
