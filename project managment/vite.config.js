import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({ command }) => ({
  plugins: [react()],
  cacheDir: '.vite-orbit',
  base: command === 'build' ? '/CODSOFT_TASKSNO/project%20managment/' : '/',
  server: { host: '0.0.0.0', proxy: { '/api': 'http://127.0.0.1:3001' } }
}));


