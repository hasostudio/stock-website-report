# TODO: Human Tasks - Multilingual Stock Website

## Cloudflare Deployment (Required)

### 1. Add custom domain lstock.org to Cloudflare
- [ ] Go to Cloudflare Dashboard (https://dash.cloudflare.com)
- [ ] Click "Add a site"
- [ ] Enter "lstock.org"
- [ ] Select Free plan (or Pro if needed)
- [ ] Complete DNS verification
- [ ] **Update nameservers** at your domain registrar (e.g., GoDaddy, Namecheap)
  - Cloudflare will provide nameservers like:
    - `ns1.cloudflare.com`
    - `ns2.cloudflare.com`

### 2. Configure SSL/TLS
- [ ] Cloudflare Dashboard → SSL/TLS
- [ ] Set "Encryption Mode" to **Full** (recommended) or "Flexible"
- [ ] Enable "Always Use HTTPS"

### 3. Connect GitHub to Cloudflare Pages
- [ ] Cloudflare Dashboard → Pages
- [ ] Click "Create a project" → "Connect to Git"
- [ ] Authorize Cloudflare to access your GitHub
- [ ] Select repository: `your-repo/stock-website-report`
- [ ] Configure build:
  - Build command: `npm run build`
  - Build output directory: `dist`
- [ ] Click "Save and Deploy"

### 4. Set up custom domain in Cloudflare Pages
- [ ] After deployment, go to Pages → Your project → Custom domains
- [ ] Click "Custom domain"
- [ ] Enter "lstock.org"
- [ ] DNS will be automatically configured

## Search Engine Optimization (Required)

### 5. Google Search Console
- [ ] Visit https://search.google.com/search-console
- [ ] Add property: `https://lstock.org`
- [ ] Verify ownership (recommended: DNS TXT record)
- [ ] Submit sitemap: `https://lstock.org/sitemap.xml`
- [ ] Check for any indexing issues

### 6. Bing Webmaster Tools (Optional but recommended)
- [ ] Visit https://www.bing.com/webmasters
- [ ] Add property and verify
- [ ] Submit sitemap

### 7. Google Analytics (Optional)
- [ ] Create GA4 property at https://analytics.google.com
- [ ] Get Measurement ID (e.g., G-XXXXXXXXXX)
- [ ] Add to index.html `<head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## Content & Assets (Required)

### 8. Create Open Graph image
- [ ] Create image: `og-image.png` (1200x630 pixels)
- [ ] Recommended: Use a simple design with:
  - Website title "國際股市期貨總覽"
  - Your branding/logo
  - Place in: `public/og-image.png`
- [ ] Test with: https://developers.facebook.com/tools/debug/

### 9. Review and customize translations
- [ ] Edit `src/i18n/locales/*.json` files
- [ ] Add company name, contact info, etc.
- [ ] Verify all text is appropriate for each language

## Performance & Security (Optional)

### 10. Cloudflare Speed Optimization
- [ ] Cloudflare Dashboard → Speed → Optimization
- [ ] Enable "Auto Minify" (JavaScript, CSS, HTML)
- [ ] Enable "Brotli" compression
- [ ] Consider enabling "Rocket Loader"

### 11. Cloudflare Caching Rules
- [ ] Cloudflare Dashboard → Caching → Configuration
- [ ] Set Browser Cache TTL: "Respect Existing Headers"
- [ ] Create Page Rule for static assets:
  - Pattern: `*lstock.org/assets/*`
  - Cache Level: "Cache Everything"
  - Edge Cache TTL: "1 month"

### 12. Enable Cloudflare Analytics
- [ ] Cloudflare Dashboard → Analytics
- [ ] Review traffic patterns
- [ ] Set up alerts for downtime

## Done ✓ (Completed by AI)

- [x] Project structure with Vite
- [x] i18n configuration (i18next)
- [x] Language switcher component
- [x] Futures display with language-based priority
- [x] SEO meta tags (dynamic per language)
- [x] hreflang for multilingual SEO
- [x] sitemap.xml
- [x] robots.txt
- [x] Cloudflare Pages config (_redirects)
- [x] CSS styling for futures and language switcher
- [x] Build configuration

---

## Quick Start Commands

```bash
# Local development
cd ~/Desktop/mywork/stock-website-report
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Deploy to Cloudflare (after GitHub connection)
# Just push to main branch - Cloudflare Pages auto-deploys
```
