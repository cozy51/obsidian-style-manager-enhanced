# オリジナルの更新の取り込みとリリース

## 構成

オリジナルのコードへの変更を減らすため、翻訳はビルド時に組み込みます。

| 場所 | 内容 |
|---|---|
| `src/i18n/ja/` | 画面の翻訳。英語の原文がそのまま翻訳キーになります |
| `src/i18n/style-settings/` | Minimalテーマ、PDF++の項目の翻訳 |
| `src/enhanced/` | 表示言語、インポート、競合の検出。`main.ts` がビルドの入口です |
| `scripts/i18n/` | ビルド時の変換と、翻訳漏れの確認 |
| `docs/upstream/` | オリジナルのREADMEと変更履歴 |
| それ以外の `src/` | オリジナル。下の表の箇所だけ変更しています |

### 翻訳の仕組み

`scripts/i18n/esbuild-plugin.mjs` が、オリジナルのソースにある文字列のうち、翻訳のあるものを `t('...')` に置き換えます。ファイル自体は書き換えません。

- `` `Hello ${name}` `` のキーは `Hello {0}` です。
- IDや比較に使う文字列は、`extract.mjs` の `TECHNICAL` で除外しています。
- 翻訳しない文字列は `ignore.json` に書きます。`Theme` や `All` のように、保存値や比較にも使われる語は翻訳に追加しないでください。

項目名の翻訳は、解析した `@settings` に `title.ja` などを追加する方法で組み込みます。テーマ側に `title.ja` があれば、そちらを優先します。

### オリジナルのコードを変更した箇所

| ファイル | 理由 |
|---|---|
| `infrastructure/lang/helpers.ts` | 実行中に言語を変更できるようにする |
| `utils/CommonUtils.ts` ほか、`getSectionName`、`getOptionLabel`、`getTitle`、`withOriginal` を使う箇所 | セクション名と選択肢の翻訳、英語名での検索、日本語での日付表示 |
| `ui/components/fields/HeadingField.ts` | 種類のバッジの翻訳 |
| `ui/tabs/PreferencesTab.ts` | Enhanced版の設定を先頭に追加、リンク先とバージョン表記の変更 |
| `ui/components/ReadmeComponent.ts` | 日本語の使い方を表示 |
| `ui/StyleManagerView.ts`、`ui/views/*View.ts` | ビューの種類の重複を避ける |
| `types/ui.ts`、`ui/components/fields/*.ts` | `resetTooltip` を関数にして、表示時に翻訳する |
| `main.ts`、`ui/modals/ConfirmModal.ts` | 固定されていたプラグインIDの変更、コマンド名の翻訳 |

## 取り込み手順

初回だけ、オリジナルを `upstream` として登録します。

```bash
git remote add upstream https://github.com/emarpiee/obsidian-style-manager.git
git remote set-url --push upstream DISABLED
```

1. 作業用ブランチで取り込みます。タグは自分のリリースと混ざるので取得しません。

   ```bash
   git fetch --no-tags upstream main
   git switch -c merge-upstream main
   git merge upstream/main
   ```

2. 競合を解消します。`manifest.json`、`versions.json`、`package.json` のバージョンはこのリポジトリ側を残します。オリジナルのREADMEと変更履歴は、競合を解消するときに次のコマンドで更新します。

   ```bash
   git show upstream/main:README.md > docs/upstream/README.md
   ```

   ```bash
   git show upstream/main:CHANGELOG.md > docs/upstream/CHANGELOG.md
   ```

   ルートの `README.md` と `CHANGELOG.md` は、このリポジトリ側を残します。履歴を共有しているので、PRはスカッシュせずマージコミットで取り込んでください。

3. 翻訳漏れを確認します。

   ```bash
   npm ci
   npm run check:i18n
   ```

   - `untranslated`：`src/i18n/ja/` に追加します。翻訳しないものは `ignore.json` に追加します。
   - `read at load`：プラグインの読み込み時に一度だけ評価される文字列です。`resetTooltip` のように関数に変えます。
   - `unused key`、`unused ignore entry`：不要になったので削除します。

4. 全体を確認します。

   ```bash
   npm run health
   npm test
   npm run build
   ```

5. テスト用の保管庫で表示を確認し、READMEの対応表と `CHANGELOG.md` を更新します。

## テーマやPDF++が更新されたとき

更新後のCSSファイルを指定すると、翻訳のない項目が表示されます。

```bash
node scripts/i18n/check.mjs path/to/theme.css
```

表示された英語をキーにして、`src/i18n/style-settings/` に翻訳を追加します。ほかのテーマやプラグインに対応するときは、翻訳ファイルを作り、`index.ts` の `styleCatalogs` に `@settings` の `id` と一緒に登録します。

## リリース手順

1. `manifest.json`、`package.json`、`package-lock.json`、`versions.json`、`CHANGELOG.md` のバージョンを更新します。`main.js` と `styles.css` もリポジトリに含めているので、`npm run build` で作り直してコミットし、`main` に取り込みます。
2. GitHubの **Actions → Release Obsidian plugin → Run workflow** を、`main` を選んで実行します。`manifest.json` のバージョンと同じ名前のタグが作られます。

   タグを自分で送信しても、同じようにリリースできます。`v` は付けません。

   ```bash
   git tag 1.0.0
   git push origin 1.0.0
   ```

3. 検査とビルドに通ると、`main.js`、`manifest.json`、`styles.css` を付けたリリースがすぐに公開されます。説明文には `CHANGELOG.md` の該当バージョンの内容が入ります。

BRATは公開済みのリリースだけを見て、バージョンが上がったときに更新します。下書きのリリースは取得できません。変更を配布するときは、必ずバージョンを上げてください。
