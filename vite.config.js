import { defineConfig } from 'vite'

// NOTE: base must be either:
//   - '/stock-website-report/'  for GitHub Pages at that path (current)
//   - './'                       for relative paths (works everywhere: file://, any host)
//
// When changing base, also update the "Deploy to GitHub Pages" badge URL
// in README.md if needed. The deploy.yml workflow uses dist/ directly
// and does not depend on this base value.
export default defineConfig({
  base: '/stock-website-report/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})