# 貢献ガイド

[English](CONTRIBUTING.md) | [日本語](CONTRIBUTING.ja.md)

このプロジェクトは、メンテナーの各リポジトリで共通の開発ワークフローに従います。

## 開発ワークフロー

1. **まず Issue を立てる。** すべての変更は Issue から始めます（Issue テンプレート使用）。目的・予定する作業・完了の定義を書いてください。
2. **`main` からブランチを作る。** 名前は `<type>/<issue-number>-<slug>` 形式（例: `feat/12-add-event-section`、`fix/9-theme-flash`、`docs/3-readme`）。
3. **実装とテスト。** PR を開く前にローカルで確認を実行してください。
   - `npm test` — 短縮リンク設定・テーマロジック・ページ構造の単体テスト
   - ビルド工程はありません。サイトは素の HTML / CSS / JavaScript をそのまま配信します
4. **Pull Request を開く。** PR テンプレートを埋め、`Closes #<number>` で Issue と紐付けてください。
5. **「Rebase and merge」でマージ**して `main` の履歴を直線に保ち、ブランチを削除してください。

## コミットメッセージ

コミットメッセージは **英語の Conventional Commits** 形式です。

```
feat: add an events section to the top page
fix: keep the saved theme when storage is unavailable
docs: update documentation for v1.0.0
```

使用する type: `feat`、`fix`、`docs`、`test`、`chore`、`refactor`。

## デプロイ

デプロイは CLI のみです（GitHub 連携は解除済み）。

```bash
vercel deploy --prod
```

`main` への push では自動デプロイされません。

## リリース

リリースは `main` から切り、バージョンを上げて `vX.Y.Z` タグを付け、ノートのみの GitHub Release を公開します（バイナリ添付なし）。

## 注意

- 秘密情報をコミットしないでください。ローカルの Vercel 紐付け（`.vercel/`）と `.env*` は gitignore 済みです。
- 短縮リンク（`/discord`、`/x`、`/note`）は `vercel.json` にあります。`lib/site.mjs` と同期を保ってください（テストで一致を確認します）。
