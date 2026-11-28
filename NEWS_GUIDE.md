# お知らせ記事の管理方法

このサイトのお知らせは、GitHub Pagesだけで動作する静的な構成です。管理画面、データベース、バックエンド、認証機能は使用していません。

## ファイル構成

- `data/news.json`: 記事の基本情報と公開状態
- `articles/`: Markdown形式の記事本文
- `assets/news/`: サムネイルと記事内画像
- `article.html?id=記事ID`: 記事詳細ページ

## 記事を追加する

1. サムネイル画像を`assets/news/`へ追加します。
2. `articles/_template.md`を複製し、記事IDと同じ名前で保存します。
3. Markdownファイルへ本文を記入します。
4. `data/news.json`へ記事情報を追加します。
5. 公開準備中は`published`を`false`にします。
6. 内容を確認後、`published`を`true`にして公開します。

記事IDには、半角英数字とハイフンを使用してください。同じIDを重複して使用しないでください。日付は`YYYY-MM-DD`形式で記入してください。

カテゴリーは次のいずれかを使用します。

- チーム情報
- 大会情報
- 選手情報
- その他

## JSONの記入形式

記入例は`data/news.example.json`にあります。

```json
{
  "id": "article-id",
  "title": "記事タイトル",
  "date": "2026-01-01",
  "category": "チーム情報",
  "thumbnail": "assets/news/thumbnail.webp",
  "bodyPath": "articles/article-id.md",
  "published": false
}
```

## Markdownで使用できる記法

- `#`から`######`までの見出し
- `**太字**`
- `-`による箇条書き
- `1.`による番号付きリスト
- Markdown形式の表
- `![説明](画像パス)`による画像
- `[リンク名](URL)`によるリンク

Markdown内のHTMLはHTMLとして実行されず、通常の文字として表示されます。リンクと画像には`http`、`https`、同一サイト内の相対パスのみ使用できます。

## 記事を編集する

タイトル、日付、カテゴリー、画像、公開状態は`data/news.json`で変更します。本文は`bodyPath`で指定したMarkdownファイルを編集します。

## 記事を非公開にする

対象記事の`published`を`false`にします。トップページ、NEWSページ、記事詳細ページから表示されなくなります。

GitHub上に保存したファイルは、`published`が`false`でも閲覧される可能性があります。非公開記事に機密情報、個人情報、公開前の重要情報を保存しないでください。

## 記事を削除する

1. `data/news.json`から対象記事の項目を削除します。
2. 対応する`articles/`内のMarkdownファイルを削除します。
3. 使用しなくなった画像を`assets/news/`から削除します。

JSONの末尾に不要なカンマを残さないよう注意してください。
