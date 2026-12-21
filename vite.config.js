import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages의 저장소 하위 경로에서도 사용할 수 있습니다.
  base: './',
})
