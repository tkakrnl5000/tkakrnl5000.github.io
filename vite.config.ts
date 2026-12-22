import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // 상대 경로로 빌드해 하위 경로(GitHub Pages 등)에서도 그대로 동작합니다.
  base: './',
  plugins: [react(), tailwindcss()],
});
