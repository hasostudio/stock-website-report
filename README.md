# Stock Website Report

A static stock market report website with multi-language support (zh-TW, ko-KR, ja-JP).

## Live Site

[![Deploy to GitHub Pages](https://github.com/hasostudio/stock-website-report/actions/workflows/deploy.yml/badge.svg)](https://github.com/hasostudio/stock-website-report/actions/workflows/deploy.yml)

**URL:** https://hasostudio.github.io/stock-website-report/

## Features

- Multi-language support: Traditional Chinese (zh-TW), Korean (ko-KR), Japanese (ja-JP)
- Browser language auto-detection with localStorage persistence
- Language switcher UI component
- Built with Vite for fast builds and optimized assets

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

This site is automatically deployed to **GitHub Pages** on every push to `main`.

The deployment uses GitHub's global CDN (Fastly + Cloudflare) which provides excellent accessibility from:
- Taiwan
- Hong Kong
- South Korea
- Japan
- Global regions

No region-blocking services are used. The site loads without VPN from all target regions.

## Project Structure

```
stock-website-report/
├── .github/workflows/    # CI/CD automation
├── dist/                 # Build output (auto-generated)
├── src/                  # Source code
│   ├── i18n/            # Translations
│   ├── components/      # UI components
│   └── main.js          # Entry point
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json
```

## License

ISC
