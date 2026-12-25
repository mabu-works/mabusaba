# まぶ鯖 公式サイト

[English](README.md) | [日本語](README.ja.md)

Discordコミュニティ「まぶ鯖」の公式サイトです。素の HTML / CSS / JavaScript で構築し、Vercel で公開します（ビルド不要）。

| 項目       | 内容                                        |
| ---------- | ------------------------------------------- |
| バージョン | v1.2.0                                      |
| 状態       | 公開中                                      |
| 稼働先     | https://mabusaba.vercel.app/                |
| 実装       | HTML / CSS / JavaScript（素の、ビルドなし） |
| 更新履歴   | [CHANGELOG.md](CHANGELOG.md)                |

## 📖 概要

セクション: ヒーロー / できること / 公式メディア（Discord・X・note）/ mabubot紹介 / 安心の取り組み / 他サーバー連携 / FAQ / 参加

## 📝 使い方

### 公開（Vercel）

- プロジェクト: Vercel（個人アカウント i-mabu、Hobby プラン）の `mabusaba`
- 本番 URL: [mabusaba.vercel.app](https://mabusaba.vercel.app/)
- デプロイは CLI のみです（2026-11-20 の決定で、全プロジェクトで GitHub 連携を解除済み）

#### 通常の更新

リポジトリのルートで `vercel deploy --prod` を実行してデプロイします。`main` への push では自動デプロイされません。

独自ドメインは当面使いません。将来使う場合は、Vercel プロジェクトの **Domains** から追加し、`lib/site.mjs` の `SITE_URL` と `sitemap.xml`、`robots.txt` の URL もドメイン側へ差し替えてください。

### ローカル確認

```bash
python3 -m http.server 8000
# http://localhost:8000 を開く
```

### テスト

```bash
npm test        # 短縮リンク設定・テーマロジック・ページ構造の単体テスト
npm run check   # 静的確認（構文・内部リンク・秘密情報パターン）
```

### コード整形

整形基準は Prettier（デフォルト設定、`.prettierrc.json`）です。

## 📁 ファイル構成

```
index.html          トップページ（全セクション）
404.html            404ページ
css/style.css       スタイル（層構成、ダーク / ライトの2テーマ）
js/common.js        共通土台（テーマ切替 / 招待リンクコピー / スクロール表示 / 年表示 / 夜の海テーマの演出）
lib/site.mjs        サイト共通の URL・名称と短縮リンクの正本リスト
lib/theme.mjs       テーマ初期化・切り替えの純粋ロジック（テスト対象）
assets/images/      ヒーロー・連携セクションのイラスト（WebP）
favicon.svg         三日月ファビコン
robots.txt / sitemap.xml
tests/              node:test による単体テスト
scripts/check.mjs   静的確認（構文・内部リンク・sitemap・秘密情報パターン）
vercel.json         短縮リンク（/discord /x /note）+ セキュリティヘッダー + キャッシュ
```

## 🔗 関連

- 公式サイト: [mabusaba.vercel.app](https://mabusaba.vercel.app/)
- Discord招待: [discord.gg/GKkW4wCAVp](https://discord.gg/GKkW4wCAVp)（短縮: [mabusaba.vercel.app/discord](https://mabusaba.vercel.app/discord)）
- 公式X: [@mabu_saba](https://x.com/mabu_saba)（短縮: [mabusaba.vercel.app/x](https://mabusaba.vercel.app/x)）
- 公式note: [note.com/mabu_saba](https://note.com/mabu_saba)（短縮: [mabusaba.vercel.app/note](https://mabusaba.vercel.app/note)、開設後に有効）

## ライセンス

MIT（[LICENSE](LICENSE) 参照）。
