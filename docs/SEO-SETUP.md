# SEO Setup Documentation

## Implemented Features

### ✅ Meta Tags
- Unique title and meta description per language
- Open Graph tags for social media sharing
- Twitter Card tags
- Canonical URL

### ✅ hreflang Implementation
The following hreflang tags are automatically generated:
```html
<link rel="alternate" hreflang="zh-TW" href="https://lstock.org/?lang=zh-TW" />
<link rel="alternate" hreflang="zh-HK" href="https://lstock.org/?lang=zh-HK" />
<link rel="alternate" hreflang="zh-CN" href="https://lstock.org/?lang=zh-CN" />
<link rel="alternate" hreflang="ko" href="https://lstock.org/?lang=ko" />
<link rel="alternate" hreflang="ja" href="https://lstock.org/?lang=ja" />
<link rel="alternate" hreflang="x-default" href="https://lstock.org/" />
```

### ✅ Sitemap
- `public/sitemap.xml` contains all language variants
- Updated automatically on build

### ✅ Robots.txt
- `public/robots.txt` allows all crawlers
- Points to sitemap.xml

### ✅ Static Generation
- Vite builds to static HTML/CSS/JS
- Fast loading for SEO

---

## Manual SEO Tasks (Human Required)

### Google Search Console Setup
1. Go to https://search.google.com/search-console
2. Add property: `https://lstock.org`
3. Verify ownership (DNS TXT record recommended)
4. Submit sitemap: `https://lstock.org/sitemap.xml`

### Bing Webmaster Tools
1. Go to https://www.bing.com/webmasters
2. Add property
3. Verify ownership
4. Submit sitemap

### Open Graph Image
Create `public/og-image.png`:
- Size: 1200x630 pixels
- Should include website title/logo
- Test with: https://developers.facebook.com/tools/debug/

---

## SEO Best Practices Implemented

1. **Semantic HTML** - Proper header/footer/section tags
2. **Fast Loading** - Static generation, minimal JS
3. **Mobile Responsive** - CSS media queries for all screen sizes
4. **Unique Content** - Each language has translated content
5. **URL Structure** - Clean URLs with lang parameter
6. **Alternate Links** - hreflang for multilingual SEO
