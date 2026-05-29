# Stock Website Report

A static stock market report website with TradingView widgets, multi-language support (zh-TW, ko-KR, ja-JP), and broad regional accessibility.

## Live Site

[![Deploy to GitHub Pages](https://github.com/hasostudio/stock-website-report/actions/workflows/deploy.yml/badge.svg)](https://github.com/hasostudio/stock-website-report/actions/workflows/deploy.yml)

**URL:** https://hasostudio.github.io/stock-website-report/

## Features

- TradingView embedded widgets (ticker, charts, screener, market quotes, heatmap, news)
- Multi-language support: Traditional Chinese (zh-TW), Korean (ko-KR), Japanese (ja-JP)
- Browser language auto-detection with localStorage persistence
- Language switcher UI component
- Built with Vite — fast builds, optimized assets, out-of-the-box code splitting
- No blocked resources: no Google Fonts, no Google APIs, no Facebook pixels, no analytics trackers
- UTF-8 charset + proper `<html lang>` attribute
- Works from `file://`, any static host, or CDN

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production  →  dist/ folder
npm run build

# Preview production build locally
npm run preview
```

`npm run build` output is self-contained in `dist/` — no server required.

## Project Structure

```
stock-website-report/
├── .github/workflows/    # CI/CD: auto-deploy to GitHub Pages on push to main
├── dist/                 # Build output — deploy this folder
├── src/
│   ├── css/styles.css    # All styles
│   └── main.js           # Entry point (minimal — widgets self-initialize)
├── index.html            # HTML template + TradingView widget embeds
├── vite.config.js        # Vite config (base: /stock-website-report/)
└── package.json
```

## Deployment Options

### 1. GitHub Pages (current) ✓

**Used by:** this project. Push to `main` → auto-deploys via GitHub Actions.

| Region       | Accessibility | Notes                                      |
|--------------|--------------|--------------------------------------------|
| Taiwan       | ✓ Excellent  | Fast via GitHub's CDN                      |
| Hong Kong    | ✓ Excellent  | Cloudflare edge caching                    |
| South Korea  | ✓ Excellent  |                                              |
| Japan        | ✓ Excellent  |                                              |
| Global       | ✓ Excellent  |                                              |
| Mainland China | ⚠ Unreliable | GitHub is blocked by the Great Firewall. Pages may load with VPN, or be inaccessible. Consider alternative below. |

**To enable:** Settings → Pages → Source: GitHub Actions

---

### 2. Netlify

**Pros:** Global CDN (Cloudflare + Fastly), excellent Asia-Pacific coverage, generous free tier, instant rollbacks, branch previews.

**Cons:** Custom domain required for best China accessibility; Netlify's own domain (`netlify.app`) is blocked in mainland China.

**Deploy:**
```bash
# Option A: drag & drop dist/ folder at netlify.com/drop
# Option B: Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**China note:** Attach a custom domain + CNAME/ALIAS record. Pair with a DNS provider that has PRC-based CDN nodes (e.g., DNSPod, Alibaba Cloud DNS) for improved mainland China access.

---

### 3. Vercel

**Pros:** Edge network with strong Asia-Pacific presence, zero-config Next.js/Vite support, excellent developer experience.

**Cons:** `vercel.app` domain blocked in China. Custom domain required for China accessibility.

**Deploy:**
```bash
npm install -g vercel
vercel deploy --prod --distfolder=dist
```

**China note:** Attach a domain hosted on a PRC-friendly DNS provider. Some mainland China users report better accessibility compared to Netlify due to Vercel's broader Asian edge node presence.

---

### 4. Cloudflare Pages

**Pros:** Cloudflare's massive global network — excellent coverage across all target regions including strong PRC cross-border connectivity via Cloudflare's Shanghai PoP. **Best China accessibility among Western hosts** because Cloudflare has direct interconnects with Chinese ISPs (China Telecom, China Unicom, China Mobile).

**Cons:** Pages framework detection may interfere with pure static output — set build command to `npm run build` and output directory to `dist`.

**Deploy:** https://pages.cloudflare.com/ — connect your GitHub repo.

**China note:** ⭐ **Recommended for China-accessible deployments.** Cloudflare Pages is the strongest Western hosting option for mainland China due to Cloudflare's extensive Chinese ISP peering. The Great Firewall still blocks `pages.dev` subdomains, but a custom domain on Cloudflare Pages has significantly better mainland China accessibility than GitHub Pages, Netlify, or Vercel.

---

### 5. Amazon S3 + CloudFront

**Pros:** Highly scalable, pay-as-you-go, full control over caching headers, strong global CDN, good Asia-Pacific coverage, China region available (AWS China) if needed.

**Cons:** More complex setup; requires AWS account with billing; CloudFront's China MoA (Maintenance of Asset) requires ICP filing for `cloudfront.cn` domains in mainland China. Standard CloudFront distributions still work from outside China but are not optimized for PRC inbound traffic.

**Deploy:**
```bash
# 1. Upload dist/ to S3 bucket (public-read)
aws s3 sync dist/ s3://your-bucket-name/ --delete

# 2. Create CloudFront distribution pointing to the bucket
#    Set Default root object: index.html
#    Set TTL: cache-control max-age=3600 recommended for widget pages

# 3. (Optional) Add alternate domain name (CNAME) + free ACM SSL cert
```

**China note:** Standard AWS global CloudFront works for cross-border access but is not optimized for mainland China users. AWS China (operated by Sinnet) requires ICP filing and a separate Chinese AWS account — overkill unless you specifically need mainland China-optimized hosting.

---

### Deployment Comparison Summary

| Host              | Taiwan/HK/KR/JP | China (mainland) | Complexity | Cost      |
|-------------------|:--------------:|:----------------:|:----------:|----------:|
| GitHub Pages      | ✓ Excellent    | ✗ Blocked        | Low        | Free      |
| Netlify           | ✓ Excellent    | ⚠ Custom domain  | Low        | Free tier |
| Vercel            | ✓ Excellent    | ⚠ Custom domain  | Low        | Free tier |
| Cloudflare Pages  | ✓ Excellent    | ✓ Best of Western hosts | Low   | Free tier |
| S3 + CloudFront   | ✓ Excellent    | ⚠ Cross-border only | Medium | Pay-as-you-go |

**For maximum China accessibility:** Cloudflare Pages + custom domain. For fastest global deployment without China concerns: GitHub Pages (current setup).

## Regional Accessibility Notes

### Taiwan, Hong Kong, South Korea, Japan
All listed hosting options perform well. No special configuration needed.

### Mainland China

**The reality:** Most Western-hosted sites are partially or fully blocked by the Great Firewall.

- **GitHub** (`github.io`, `githubusercontent.com`) — blocked at DNS level; inaccessible without VPN
- **`pages.dev` (Cloudflare Pages)** — blocked
- **`netlify.app`, `vercel.app`** — blocked
- **Custom domains on any of the above** — routing is less consistently blocked than the bare domains, but still subject to intermittent filtering

**What doesn't help:** HTTPS, CDN, or hiding the domain — the firewall targets known hostnames.

**Practical recommendation:** If mainland China audience is critical, consider:
- **Cloudflare Pages** with a custom domain + DNS provider with PRC-based anycast (some Chinese DNS providers advertise this)
- **Alibaba Cloud OSS + CDN** (requires ICP filing, but 100% accessible)
- **Tencent Cloud COS + CDN** (same — ICP filing needed, fully accessible)
- Accept that some users will need a VPN

For a **TradingView widget page** (no auth, no backend, low business criticality), the current GitHub Pages deployment is the right tradeoff: excellent for Taiwan/HK/KR/JP, acknowledged limitation for mainland China.

## No Blocked Resources

This site uses only:
- TradingView Widgets (loaded from `s3.tradingview.com`) — accessible in all target regions
- Self-hosted CSS/JS assets

**Not used (and never will be):** Google Fonts, Google Analytics, Google Tag Manager, Facebook Pixel, Hotjar, Mixpanel, or any other tracker blocked in any target region.

## i18n / Language Support

The site detects browser language in this order:
1. `?lang=` URL query param (highest priority, persisted via `history.replaceState`)
2. `localStorage.getItem('lang')` (set by language switcher)
3. `navigator.language` / `navigator.languages`
4. Falls back to `zh-TW` (Traditional Chinese)

Supported locales: `zh-TW`, `ko-KR`, `ja-JP`. The language switcher in the header updates all widget locale settings simultaneously.

## License

ISC