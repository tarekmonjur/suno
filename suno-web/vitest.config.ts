import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@/public': fileURLToPath(new URL('./public', import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
  },
  server: {
    fs: {
      cachedChecks: false,
    },
  },
});
