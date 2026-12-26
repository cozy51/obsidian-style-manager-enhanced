# Style Manager Enhanced

日本語 | [English](README.en.md)

[emarpiee](https://github.com/emarpiee) さんの [Style Manager](https://github.com/emarpiee/obsidian-style-manager) 0.6.0 を、日本語で使えるようにしたObsidianプラグインです。テーマ、CSSスニペット、スタイル設定を1つの画面で管理し、プリセットとして保存・切り替えできます。

> [!WARNING]
> **オリジナルのStyle Managerや、[Style Settings](https://github.com/mgmeyers/obsidian-style-settings) と同時に有効にしないでください。** 同じ設定を取り合うため、表示が崩れることがあります。オリジナルのStyle Managerが有効な間、このプラグインは自動で停止します。

## オリジナルとの違い

- 画面、ダイアログ、通知、コマンド名を日本語で表示します。
- 次のスタイル設定の項目名、説明、選択肢を日本語で表示します。
  - Minimalテーマ（Minimal、Minimal Cards、Minimal Advanced Settings）
  - PDF++
- 表示言語を「Obsidianの言語設定に従う」「日本語」「English」から選べます。
- オリジナルの設定とプリセットを、確認のうえでインポートできます。
- オリジナルと同時に有効にすると警告し、設定を守るために停止します。
- 日本語表示中でも、スタイルタブの検索に英語の項目名を使えます。検索語を入力してEnterキーを押してください。

設定の保存形式、設定値、初期値、CSSクラス、コマンドIDはオリジナルと同じです。翻訳はプラグイン側に持っているので、テーマを更新しても消えません。テーマに新しく追加された項目は、翻訳を追加するまで英語で表示されます。

## インストール

### BRATを使う場合

1. [BRAT](https://github.com/TfTHacker/obsidian42-brat) をインストールして有効にします。
2. BRATの設定で **Add beta plugin** を選択し、`cozy51/obsidian-style-manager-enhanced` を入力します。

### 手動の場合

1. [Releases](https://github.com/cozy51/obsidian-style-manager-enhanced/releases) から `main.js`、`manifest.json`、`styles.css` をダウンロードします。
2. 保管庫の `.obsidian/plugins/style-manager-enhanced/` に入れます。
3. Obsidianを再起動し、**設定 → コミュニティプラグイン** で「Style Manager Enhanced」を有効にします。

## オリジナルからの移行

1. 保管庫をバックアップします。
2. オリジナルのStyle Managerを**無効**にします。アンインストールはしないでください。設定ファイルが削除され、インポートできなくなります。
3. Style Manager Enhancedを有効にします。
4. インポートの確認が表示されたら、**インポート** を選択します。スタイル設定、プリセット、スケジュール、端末専用設定がコピーされます。
5. 表示を確認できたら、オリジナルをアンインストールできます。

オリジナルを有効にしたままでも、表示された警告の **オリジナル版を無効にする** を選択すれば、続けて手順4に進みます。

インポートは、あとから **環境設定 → 設定のインポート** でも実行できます。この場合、現在の設定とプリセットは置き換えられます。直前の状態は **環境設定 → プラグインの設定を元に戻す** で復元できます。

オリジナルの設定ファイルは読み取るだけで、変更も削除もしません。

### ホットキーの移行

ホットキーは引き継がれません。**設定 → ホットキー** で「Style Manager Enhanced」を検索し、設定し直してください。

まとめて移す場合は、Obsidianを終了してから `.obsidian/hotkeys.json` をバックアップし、`"style-manager:` を `"style-manager-enhanced:` に置き換えます。

### Style Settingsからの移行

**その他の操作（︙） → プリセットをインポート… → Style Settingsからインポート** を選択すると、現在の設定をプリセットとして取り込めます。取り込んだあと、Style Settingsを無効にしてください。

## 使い方

コマンド **パネルを表示**、または **設定 → Style Manager Enhanced** で開きます。

| タブ | できること |
|---|---|
| スタイル | テーマ、プラグイン、スニペットが用意した項目を調整します |
| スニペット | CSSスニペットの作成、編集、有効・無効の切り替えを行います |
| テーマ | テーマの作成、編集、複製、切り替えを行います |
| プリセット | 現在の状態を保存し、あとから適用します。日時を決めて自動で適用することもできます |
| 分離 | この端末だけの設定を使うかどうかを切り替えます |
| 環境設定 | 表示言語、インポート、バックアップ、通知などを設定します |

### 共有設定と端末専用設定

- **共有設定**：通常の保存先です。同じ保管庫を使うすべての端末に反映されます。
- **端末専用設定**：**分離モード** を有効にした端末だけで使う設定です。この端末での変更は、共有設定に影響しません。

### プリセットを適用するときの動作

- **上書き**：現在のスタイルをリセットしてから、プリセットを適用します。
- **統合**：現在のスタイルを残し、プリセットに含まれる項目だけを変更します。

### バックアップ

**環境設定 → バックアップと復元** から、設定、プリセット、スニペット、テーマを1つのZIPに保存できます。復元すると現在の設定が上書きされますが、直前の設定は `data.json.bak` に残ります。

### CSSの `@settings` と `@metadata`

書き方はオリジナルと同じです。詳しい仕様は [オリジナルのREADME（英語）](https://github.com/cozy51/obsidian-style-manager-enhanced/blob/main/docs/upstream/README.md#settings-block-settings) をご覧ください。

自分のCSSに日本語の項目名を付けるには、`title.ja` と `description.ja` を追加します。

```css
/* @settings
name: サンプル
id: my-sample
settings:
    -
        id: sample-color
        title: Accent
        title.ja: 強調色
        description.ja: 強調表示に使う色です。
        type: variable-color
        format: hex
        default: '#7c3aed'
*/
```

## 制限事項

- 日本語の項目名は、上に挙げたテーマとプラグインだけに対応しています。ほかの項目は、作者が用意した言語で表示されます。
- `@settings` の詳細な仕様書は英語です。
- 動作確認はLinux版のObsidian 1.16.2で行っています。Windows、macOS、モバイル版では未確認です。

不具合は [Issues](https://github.com/cozy51/obsidian-style-manager-enhanced/issues) へお知らせください。このプラグインの問題を、オリジナルの作者へ報告しないようお願いします。

## 対応バージョン

| Style Manager Enhanced | Style Manager | Minimalテーマ | PDF++ | 必要なObsidian |
|---|---|---|---|---|
| 1.0.0 | 0.6.0 | 9.1.4 | 0.40.31 | 1.10.0以降 |

## 開発

```bash
npm ci
npm run check:i18n
npm run health
npm test
npm run build
```

構成、オリジナルの更新の取り込み、リリースの手順は [docs/UPSTREAM.md](docs/UPSTREAM.md) にまとめています。

## ライセンスとクレジット

[GPL-3.0](LICENSE.md)

- [Style Manager](https://github.com/emarpiee/obsidian-style-manager) © 2026 emarpiee
- [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) © 2023 mgmeyers（Style Managerの基になったプラグイン）
- 2026年12月、cozy51が日本語化、表示言語の選択、設定のインポート、競合の検出を追加

オリジナルの作者への支援は [Ko-fi](https://ko-fi.com/emarpiee) から行えます。
