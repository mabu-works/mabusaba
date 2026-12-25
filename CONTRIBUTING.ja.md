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

## イシューとプルリクエスト

- イシューは小さい話題ごとに一つ作成してください。大きな作業は
  小さい話題へ分けてイシューを切り、親イシューには子イシューへの
  リンクと全体像だけを残してください。
- 作業の節目ごとに、進捗・判断と理由・検証結果・残件をメモとして
  イシューへコメントでまとめて追加してください。イシューを閉じる前に
  結果（コミット、テスト・CI、未確認事項）をコメントし、イシューだけ
  読めば経緯が追える形にしてください。
- イシューテンプレート（バグ報告 / 機能要望 / 作業）を使ってください。
  ラベルは種類 `bug` / `enhancement` / `task` / `documentation`、
  優先度 `priority: high` / `priority: low`、
  状態 `blocked` / `needs decision` です。
- Pull Request は小さく、1イシューの範囲に絞り、`Closes #<番号>` で
  イシューと連携してください。検証結果を書き、CI が緑のときだけ
  マージしてください。
- コミットメッセージは英語の
  [Conventional Commits](https://www.conventionalcommits.org/) 形式で、
  コミットには GPG 署名を付けてください。
- 秘密情報や個人情報をイシュー・Pull Request に書かないでください。
  伏せてから貼ってください。
