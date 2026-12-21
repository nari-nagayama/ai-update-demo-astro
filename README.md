# しおさい水産（架空）サイト — Astro単体版

AI保守のトークン計測用デモ。中身・デザイン・URLは `flat_html`（素のHTML版）と同じ。共通パッケージには頼らず、このフォルダだけで動く。

## 手元で見る

```sh
cd flat_astro
npm install
npm run dev      # http://localhost:4331/
npm run build    # dist/ に静的HTMLを出力
```

Astro 7 / Node.js 22.22 以上。

## ファイル構成

| パス | 内容 |
|---|---|
| `src/content/news/*.md` | お知らせ（1件1ファイル。ファイル名がURLになる） |
| `src/lib/site.ts` | 会社名・住所・電話番号・メニュー |
| `src/pages/` | 各ページ（`/` `/about/` `/services/` `/news/` `/news/{id}/` `/contact/`） |
| `src/components/` | ヘッダー・フッター・お知らせカードなどの部品 |
| `src/styles/global.css` | 全ページ共通のCSS（素のHTML版と同じもの） |
| `src/assets/` | 画像（ビルド時に最適化される） |

## この版の特徴（計測で見たい点）

- お知らせは **Markdownを1ファイル足すだけ** で、一覧・トップ・詳細に反映される
- 会社情報やメニューは `src/lib/site.ts` の1か所を直せば全ページに反映される
- 公開にはビルドが必要（`npm run build`）
