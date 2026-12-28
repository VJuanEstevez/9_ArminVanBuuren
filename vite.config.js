import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: '../public',
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    minify: 'esbuild',
    cssMinify: true,
  },
  server: {
    port: 5173,
    strictPort: false
  }
})
