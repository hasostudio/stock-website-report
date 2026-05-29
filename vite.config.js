import { defineConfig } from 'vite'
import { resolve } from 'path'
import { fileURLToPath } from 'url'
import localesPlugin from './plugins/seo-locales.js'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// Cloudflare Pages deployment — set base to '/' for lstock.org
export default defineConfig({
  base: '/',
  plugins: [localesPlugin()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
})