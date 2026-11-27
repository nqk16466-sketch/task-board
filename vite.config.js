import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages（https://<ユーザー名>.github.io/task-board/）で配信するためのパス
  base: '/task-board/',
})
