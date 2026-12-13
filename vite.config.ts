import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path defaults to './' so GitHub Pages user or project sites both resolve assets cleanly.
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? './',
  plugins: [react()],
  build: {
    sourcemap: false,
    cssMinify: true,
  },
});
