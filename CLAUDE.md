# CLAUDE.md

このファイルは、本リポジトリで作業する Claude Code へのガイドです。

## プロジェクト概要

- 名称: task-board
- 概要: タスクの追加・完了切り替え・削除ができるタスクボード（React製のSPA）
- タスクはブラウザの localStorage（キー: `task-board.tasks`）に保存され、リロードしても残る

## 技術スタック

- React 19（JavaScript / JSX）
- Vite（開発サーバー・ビルド）
- oxlint（Lint）
- パッケージマネージャー: npm

## よく使うコマンド

- 依存関係のインストール: `npm install`
- 開発サーバー起動: `npm run dev`
- 本番ビルド: `npm run build`
- Lint: `npm run lint`
- テスト: 未導入

## デプロイ（GitHub Pages）

- `main` へのプッシュで `.github/workflows/deploy.yml` が動き、lint → build → GitHub Pages へ自動デプロイされる
- 公開URL: https://nqk16466-sketch.github.io/task-board/
- `vite.config.js` の `base: '/task-board/'` はリポジトリ名と一致させる必要がある（リポジトリ名を変えたら合わせて変更する）
- アセットの参照は `/` 始まりの絶対パスを直書きせず、`import` するか `public/` に置いて Vite に解決させる

## ディレクトリ構成

```
src/
  main.jsx              エントリーポイント
  App.jsx               タスクの状態管理（追加・切り替え・削除）
  index.css             全体のスタイル
  components/
    TaskForm.jsx        タスク入力フォーム
    TaskItem.jsx        タスク1件の表示（チェックボックス・削除ボタン）
```

## コーディング規約

- 既存コードのスタイル・命名規則に合わせる
- 変更は依頼された範囲に留め、無関係なリファクタリングは行わない
- テストがある場合は、変更後にテストを実行して通ることを確認する

## Git 運用ルール

- **コードを変更したら、そのたびにコミットして GitHub にプッシュする。**
  - 変更が一区切りついたら（テストがある場合はテストが通ったことを確認してから）、`git add` → `git commit` → `git push` まで行う
  - 1コミットには1つのまとまった変更を入れる
- コミットメッセージは変更内容が分かるように簡潔に書く（日本語可）
  - 例: `タスク一覧の並び替え機能を追加`、`ログイン時のバリデーションを修正`
- `.env`、認証情報、APIキーなどの秘密情報は絶対にコミットしない（`.gitignore` に追加する）
- `git push --force` や `git reset --hard` など履歴を破壊する操作は、ユーザーの明示的な指示がない限り行わない
- プッシュに失敗した場合（コンフリクト、認証エラーなど）は、勝手に強制解決せずユーザーに報告する


## デプロイ先
https://nqk16466-sketch.github.io/task-board/
また、現在のプロジェクト内容をもとに、技術スタックとコンポーネントの命名規約も追記してください。