import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [svgr(), react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://130.162.179.114:4001',
        changeOrigin: true,
      },
      '/images': {
        target: 'http://130.162.179.114:4001',
        changeOrigin: true,
      },
    },
  },
});
