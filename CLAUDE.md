# CLAUDE.md

このファイルは、本リポジトリで作業する Claude Code へのガイドです。

## プロジェクト概要

- 名称: task-board
- 概要: タスクの追加・完了切り替え・削除ができるタスクボード（React製のSPA）
- タスクはブラウザの localStorage（キー: `task-board.tasks`）に保存され、リロードしても残る

## 技術スタック

- React 19（JavaScript / JSX、TypeScript は未使用）
- Vite 8（開発サーバー・ビルド、`@vitejs/plugin-react`）
- oxlint（Lint、設定は `.oxlintrc.json`）
- スタイル: 素の CSS（`src/index.css` に集約。CSS フレームワーク・CSS-in-JS は未使用）
- 状態管理: React の `useState` / `useEffect` のみ（外部ライブラリなし）
- データ保存: ブラウザの localStorage
- パッケージマネージャー: npm
- ホスティング: GitHub Pages（GitHub Actions でデプロイ）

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

## コンポーネントの命名規約

既存コード（`App.jsx`、`TaskForm.jsx`、`TaskItem.jsx`）の書き方に合わせる。

- **コンポーネント名・ファイル名:** PascalCase で、ファイル名とコンポーネント名を一致させる（例: `TaskItem.jsx` → `function TaskItem`）
  - タスク関連の部品は `Task` を接頭辞にする（`TaskForm`、`TaskItem` など）
- **配置:** `App` 以外の部品は `src/components/` に置く。1ファイル1コンポーネント
- **定義と export:** `function` 宣言で定義し、ファイル末尾で `export default` する
- **拡張子:** JSX を含むファイルは `.jsx`。import 時も拡張子まで書く（例: `import TaskForm from './components/TaskForm.jsx'`）
- **props:**
  - 親から受け取るイベント用の関数は `on` + 動詞（`onAdd`、`onToggle`、`onDelete`）
  - データは名詞で渡す（例: `task`）
- **関数名:**
  - コンポーネント内のイベントハンドラは `handle` + 対象（`handleSubmit`）
  - 状態を更新する関数は 動詞 + 名詞（`addTask`、`toggleTask`、`deleteTask`）
- **state:** `[値, set値]` の形にする（`[tasks, setTasks]`、`[title, setTitle]`）
- **定数:** モジュール直下の定数は UPPER_SNAKE_CASE（`STORAGE_KEY`）
- **localStorage のキー:** `task-board.` を接頭辞にする（`task-board.tasks`）
- **CSS クラス名:** kebab-case（`task-item`、`delete-button`）。状態は追加クラスで表す（`task-item completed`）
- **UI の文言:** 日本語。アイコンだけのボタンなど、見た目で意味が伝わらない要素には `aria-label` を付ける

## Git 運用ルール

- **コードを変更したら、そのたびにコミットして GitHub（`origin` の `main`）にプッシュする。**
  - 変更が一区切りついたら、`git add` → `git commit` → `git push` まで行う
  - 1コミットには1つのまとまった変更を入れる
- **プッシュ前に必ず `npm run lint` と `npm run build` が通ることを確認する**
  - `main` へのプッシュはそのまま GitHub Pages への本番デプロイになる（CI で lint / build が失敗するとデプロイされない）
  - テストを導入した場合は、テストが通ることも確認する
- `dist/`・`node_modules/` はコミットしない（`.gitignore` 済み。ビルドは CI が行う）
- コミットメッセージは変更内容が分かるように簡潔に書く（日本語）
  - 例: `タスクの並び替え機能を追加`、`空のタスクを追加できないよう修正`
- `.env`、認証情報、APIキーなどの秘密情報は絶対にコミットしない（`.gitignore` に追加する）
- `git push --force` や `git reset --hard` など履歴を破壊する操作は、ユーザーの明示的な指示がない限り行わない
- プッシュに失敗した場合（コンフリクト、認証エラーなど）は、勝手に強制解決せずユーザーに報告する
