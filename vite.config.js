import { defineConfig } from 'vite'
import { resolve } from 'path'
import { fileURLToPath } from 'url'
import localesPlugin from './plugins/seo-locales.js'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// base must match the GitHub Pages URL path:
//   '/stock-website-report/' for GitHub Pages at hasostudio.github.io/stock-website-report/
//   './' for relative paths (works everywhere — file://, surge, any static host)
// When changing base, ensure dist/ is rebuilt before deploying.
export default defineConfig({
  base: './',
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