# コンテンツの作り方

このサイトは [Astro](https://astro.build/) と、そのドキュメント用テーマ [Starlight](https://starlight.astro.build/ja/) で作っています。
`src/content/docs/` に置いた Markdown（`.md` / `.mdx`）が、1ファイルにつき1ページになります。

このファイルは `docs/` の外にあるため、サイトには公開されません（リポジトリ上では誰でも読めます）。

## ファイルとURLの対応

| ファイル（`src/content/docs/` 以下） | 公開URL（`/mountaineering` 以下） |
| :--- | :--- |
| `index.md` | `/` |
| `rain.md` | `/rain/` |
| `wear/base.md` | `/wear/base/` |
| `packing/readme.md` | `/packing/readme/` |

ファイル名は、小文字の英数字とハイフンにそろえると迷いません。

## ページを追加する手順

### 1. Markdownを作る

例：`src/content/docs/packing/kumo36.md`

```md
---
title: "Kumo 36 Superlight Backpack"
description: "36Lの超軽量バックパックのメモ"
---

## 特徴

本文を書きます。
```

- 先頭の `---` で囲んだ部分を frontmatter と呼びます。`title` は必須です。
- `title` がページの大見出し（h1）になるので、本文の見出しは `##` から始めます。
- `draft: true` を付けたページは、公開用のビルドに含まれません。

### 2. サイドバーに追加する

サイドバーは自動では増えません。`astro.config.mjs` の `sidebar` に1行追加します。

```js
{ label: 'Kumo 36', slug: 'packing/kumo36' },
```

`slug` は、`docs/` からのパスから拡張子を除いたものです。

### 3. 手元で確認する

```sh
npm install      # 初回のみ（Node.js 22.12 以上）
npm run dev      # 表示されたURLをブラウザで開く
npm run build    # 公開前にエラーがないか確認
```

### 4. 公開する

`main` に push すると、GitHub Actions（`.github/workflows/deploy.yml`）がビルドして公開します。

## 書き方のルール

### サイト内リンク

`.md` ファイルへの相対リンクは使わず、`/mountaineering/` から始まる公開URLで書きます。

```md
[肌着](/mountaineering/wear/base/)    <!-- OK -->
[肌着](./BASE.md)                     <!-- NG：リンク切れになる -->
```

### 画像

`src/assets/` に置き、Markdownからの相対パスで指定します。`docs/packing/` のページなら次のとおりです。

```md
![バックパックの写真](../../../assets/backpack.jpg)
```

### 注意書き

Starlight の記法で、目立つ枠を作れます。`note`・`tip`・`caution`・`danger` が使えます。

```md
:::caution
綿の肌着は汗冷えの原因になります。
:::
```

## 参考

- [Starlight：ページ](https://starlight.astro.build/ja/guides/pages/)
- [Starlight：Markdownでのコンテンツ作成](https://starlight.astro.build/ja/guides/authoring-content/)
- [Starlight：サイドバー](https://starlight.astro.build/ja/guides/sidebar/)