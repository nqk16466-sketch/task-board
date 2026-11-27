# task-board

React + Vite で作ったシンプルなタスクボードです。

## 機能

- テキスト入力でタスクを追加
- チェックボックスで完了 / 未完了を切り替え
- タスクの削除
- 完了済みのタスクはグレー（取り消し線付き）で表示
- タスクはブラウザの localStorage に保存され、リロードしても消えない

## 使い方

```bash
npm install
npm run dev
```

表示された URL（通常は http://localhost:5173 ）をブラウザで開いてください。

## 公開ページ

https://nqk16466-sketch.github.io/task-board/

`main` ブランチにプッシュすると、GitHub Actions で自動的にビルド・デプロイされます。

## その他のコマンド

- `npm run build` — 本番用ビルド（`dist/` に出力）
- `npm run lint` — Lint チェック
