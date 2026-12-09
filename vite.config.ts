import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  base: './',
  plugins: [
    viteSingleFile({
      removeViteModuleLoader: true,
    }),
  ],
  server: {
    open: '/app.html',
  },
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 2_000,
    reportCompressedSize: true,
    rollupOptions: {
      input: 'app.html',
    },
  },
});
