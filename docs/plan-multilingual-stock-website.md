# Multilingual Stock Website Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Build a static SPA for stock/futures prices with multi-language support (zh-TW, zh-HK, ko, ja), geo-detection, SEO, and Cloudflare deployment.

**Architecture:** Single-page app using Vite + vanilla JS with i18next for internationalization. TradingView widgets for market data. Static export for Cloudflare Pages.

**Tech Stack:** Vite, i18next, vanilla JavaScript, TradingView widgets, Cloudflare Pages

---

## Phase 1: Project Setup & i18n Foundation

### Task 1: Install i18next dependencies

**Objective:** Add internationalization library to package.json

**Files:**
- Modify: `package.json`

**Step 1: Update package.json**

```json
{
  "name": "stock-website-report",
  "version": "1.0.0",
  "description": "Multilingual stock market report website with futures prices",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "keywords": ["stock", "futures", "trading", "i18n"],
  "author": "Haso Studio",
  "license": "ISC",
  "devDependencies": {
    "vite": "^8.0.14"
  },
  "dependencies": {
    "i18next": "^24.2.3",
    "i18next-browser-languagedetector": "^8.0.4"
  }
}
```

**Step 2: Install dependencies**

Run: `cd ~/Desktop/mywork/stock-website-report && npm install`

Expected: Dependencies installed successfully

---

### Task 2: Create i18n configuration

**Objective:** Set up i18next with language detection and resource loading

**Files:**
- Create: `src/i18n/index.js`
- Create: `src/i18n/locales/zh-TW.json`
- Create: `src/i18n/locales/zh-HK.json`
- Create: `src/i18n/locales/ko.json`
- Create: `src/i18n/locales/ja.json`
- Create: `src/i18n/locales/zh-CN.json` (optional mainland China)

**Step 1: Create i18n directory structure**

```bash
mkdir -p src/i18n/locales
```

**Step 2: Create src/i18n/index.js**

```javascript
import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Language configuration with priority mapping
const resources = {
  'zh-TW': {
    translation: (await import('./locales/zh-TW.json')).default
  },
  'zh-HK': {
    translation: (await import('./locales/zh-HK.json')).default
  },
  'zh-CN': {
    translation: (await import('./locales/zh-CN.json')).default
  },
  'ko': {
    translation: (await import('./locales/ko.json')).default
  },
  'ja': {
    translation: (await import('./locales/ja.json')).default
  }
};

// Geographic mapping for auto-detection
const geoMapping = {
  'TW': 'zh-TW',
  'HK': 'zh-HK',
  'CN': 'zh-CN',
  'KR': 'ko',
  'JP': 'ja'
};

// Custom detection order: URL param → localStorage → navigator → IP geolocation
i18n
  .use(LanguageDetector)
  .init({
    resources,
    fallbackLng: 'zh-TW',
    supportedLngs: ['zh-TW', 'zh-HK', 'zh-CN', 'ko', 'ja'],
    
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: 'lang',
      lookupLocalStorage: 'user_language',
      caches: ['localStorage'],
      cookieMinutes: 10080 // 7 days
    },
    
    interpolation: {
      escapeValue: false
    },
    
    react: {
      useSuspense: false
    }
  });

// Geo-detection function (using timezone as proxy)
export function detectUserLanguage() {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
  // Map timezone to language
  if (timezone.includes('Taipei') || timezone.includes('Asia/Taipei')) return 'zh-TW';
  if (timezone.includes('Hongkong') || timezone.includes('Asia/Hong_Kong')) return 'zh-HK';
  if (timezone.includes('Seoul') || timezone.includes('Asia/Seoul')) return 'ko';
  if (timezone.includes('Tokyo') || timezone.includes('Asia/Tokyo')) return 'ja';
  
  // Default to Taiwan
  return 'zh-TW';
}

// Export language priority mapping for futures display
export const futuresPriority = {
  'zh-TW': ['TAIEX', 'KOSPI', 'NI225', 'ES'],  // Taiwan → Korea → Japan → US
  'zh-HK': ['HSI', 'TAIEX', 'KOSPI', 'NI225'],   // Hong Kong → Taiwan → Korea → Japan
  'zh-CN': ['CSI300', 'TAIEX', 'KOSPI', 'NI225'], // China → Taiwan → Korea → Japan
  'ko': ['KOSPI', 'TAIEX', 'NI225', 'ES'],       // Korea → Taiwan → Japan → US
  'ja': ['NI225', 'TAIEX', 'KOSPI', 'ES']        // Japan → Taiwan → Korea → US
};

export default i18n;
```

**Step 3: Create locale files**

Create `src/i18n/locales/zh-TW.json`:
```json
{
  "site": {
    "title": "國際股市期貨總覽",
    "description": "全球主要指數期貨報價與圖表 - 台灣、韓國、日本、美國",
    "disclaimer": "行情延遲 15 分鐘 · 僅供參考"
  },
  "nav": {
    "futures": "期貨",
    "spot": "現貨",
    "forex": "外匯",
    "crypto": "加密貨幣",
    "news": "新聞"
  },
  "futures": {
    "title": "期貨行情",
    "nasdaq": "納斯達克 E-mini",
    "taiwan": "台灣加權指數",
    "korea": "韓國 KOSPI",
    "japan": "日經 225"
  },
  "language": {
    "switch": "切換語言",
    "zh-TW": "繁體中文（台灣）",
    "zh-HK": "繁體中文（香港）",
    "zh-CN": "簡體中文",
    "ko": "한국어",
    "ja": "日本語"
  }
}
```

Create similar files for zh-HK, zh-CN, ko, ja with appropriate translations.

---

### Task 3: Create language switcher component

**Objective:** Add UI for manual language switching

**Files:**
- Create: `src/components/LanguageSwitcher.js`

```javascript
export function createLanguageSwitcher(currentLang, onChange) {
  const languages = [
    { code: 'zh-TW', label: '台灣', flag: '🇹🇼' },
    { code: 'zh-HK', label: '香港', flag: '🇭🇰' },
    { code: 'zh-CN', label: '中国', flag: '🇨🇳' },
    { code: 'ko', label: '한국', flag: '🇰🇷' },
    { code: 'ja', label: '日本', flag: '🇯🇵' }
  ];

  const container = document.createElement('div');
  container.className = 'language-switcher';
  
  const button = document.createElement('button');
  button.className = 'language-btn';
  button.innerHTML = `
    <span class="current-flag">${languages.find(l => l.code === currentLang)?.flag || '🌐'}</span>
    <span class="current-lang">${languages.find(l => l.code === currentLang)?.label || '語言'}</span>
    <span class="arrow">▼</span>
  `;
  
  const dropdown = document.createElement('div');
  dropdown.className = 'language-dropdown';
  dropdown.style.display = 'none';
  
  languages.forEach(lang => {
    const item = document.createElement('button');
    item.className = 'language-option' + (lang.code === currentLang ? ' active' : '');
    item.innerHTML = `<span class="flag">${lang.flag}</span><span class="label">${lang.label}</span>`;
    item.addEventListener('click', () => {
      onChange(lang.code);
      dropdown.style.display = 'none';
    });
    dropdown.appendChild(item);
  });
  
  button.addEventListener('click', () => {
    dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
  });
  
  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      dropdown.style.display = 'none';
    }
  });
  
  container.appendChild(button);
  container.appendChild(dropdown);
  
  return container;
}
```

---

### Task 4: Add CSS for language switcher

**Objective:** Style the language switcher dropdown

**Files:**
- Modify: `src/css/styles.css`

Add to end of file:

```css
/* Language Switcher */
.language-switcher {
  position: relative;
  display: inline-block;
  z-index: 1000;
}

.language-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: inherit;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.language-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.language-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 4px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  min-width: 150px;
}

.language-option {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 16px;
  border: none;
  background: transparent;
  color: #333;
  cursor: pointer;
  font-size: 14px;
  text-align: left;
  transition: background 0.2s;
}

.language-option:hover {
  background: #f5f5f5;
}

.language-option.active {
  background: #e3f2fd;
  color: #1976d2;
}
```

---

## Phase 2: Main SPA Structure with Futures

### Task 5: Restructure index.html as SPA template

**Objective:** Create SPA structure with i18n support and futures section

**Files:**
- Modify: `index.html`

```html
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  
  <!-- SEO Meta Tags (will be updated by JS based on language) -->
  <title data-i18n="site.title">國際股市期貨總覽</title>
  <meta name="description" data-i18n="site.description" content="全球主要指數期貨報價與圖表" />
  <meta name="keywords" content="期貨,股票,台灣,韓國,日本,美股,TradingView" />
  
  <!-- Open Graph -->
  <meta property="og:title" data-i18n="site.title" content="國際股市期貨總覽" />
  <meta property="og:description" data-i18n="site.description" content="全球主要指數期貨報價與圖表" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://lstock.org/" />
  <meta property="og:image" content="https://lstock.org/og-image.png" />
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" data-i18n="site.title" content="國際股市期貨總覽" />
  <meta name="twitter:description" data-i18n="site.description" content="全球主要指數期貨報價與圖表" />
  
  <!-- Canonical -->
  <link rel="canonical" href="https://lstock.org/" />
  
  <!-- Alternate links for SEO -->
  <link rel="alternate" hreflang="zh-TW" href="https://lstock.org/?lang=zh-TW" />
  <link rel="alternate" hreflang="zh-HK" href="https://lstock.org/?lang=zh-HK" />
  <link rel="alternate" hreflang="zh-CN" href="https://lstock.org/?lang=zh-CN" />
  <link rel="alternate" hreflang="ko" href="https://lstock.org/?lang=ko" />
  <link rel="alternate" hreflang="ja" href="https://lstock.org/?lang=ja" />
  <link rel="alternate" hreflang="x-default" href="https://lstock.org/" />
  
  <link rel="stylesheet" href="/src/css/styles.css" />
  <script type="module" src="/src/main.js"></script>
</head>
<body>
  <div class="topbar">
    <div class="container">
      <header>
        <div class="brand">
          <h1 data-i18n="site.title">國際股市期貨總覽</h1>
          <p>全球主要指數期貨 · <span data-i18n="site.disclaimer">行情延遲 15 分鐘</span></p>
        </div>
        <div class="header-actions">
          <div id="language-switcher"></div>
        </div>
      </header>
    </div>
  </div>

  <!-- Futures Section (Priority based on language) -->
  <section class="futures-section">
    <div class="container">
      <h2 data-i18n="futures.title">期貨行情</h2>
      <div class="futures-grid" id="futures-grid">
        <!-- Futures widgets will be inserted here based on language priority -->
      </div>
    </div>
  </section>

  <!-- Spot/Other sections remain the same -->
  <main>
    <div class="container">
      <!-- Existing sections: ticker, hero-grid, etc. -->
    </div>
  </main>

  <footer>
    <div class="container">
      <p data-i18n="site.disclaimer">行情延遲 15 分鐘 · 僅供參考</p>
    </div>
  </footer>
</body>
</html>
```

---

### Task 6: Create futures widget configuration

**Objective:** Define TradingView widget configs for each futures market

**Files:**
- Create: `src/config/futures.js`

```javascript
// Futures market configurations with TradingView symbols
export const futuresMarkets = {
  // NASDAQ E-mini (CME)
  'ES': {
    name: 'NASDAQ E-mini',
    symbol: 'CME:ES1!',
    displayName: {
      'zh-TW': '納斯達克 E-mini',
      'zh-HK': '納斯達克 E-mini',
      'zh-CN': '纳斯达克 E-mini',
      'ko': '나스닥 E-mini',
      'ja': 'NASDAQ E-mini'
    },
    country: 'US'
  },
  
  // Taiwan Taiex Futures
  'TAIEX': {
    name: 'Taiwan Taiex',
    symbol: 'TAIFEX:TAI',
    displayName: {
      'zh-TW': '台灣加權指數',
      'zh-HK': '台灣加權指數',
      'zh-CN': '台湾加权指数',
      'ko': '대만 가중지수',
      'ja': '台湾加权指数'
    },
    country: 'TW'
  },
  
  // Korea KOSPI Futures
  'KOSPI': {
    name: 'KOSPI 200',
    symbol: 'KRX:KS200',
    displayName: {
      'zh-TW': '韓國 KOSPI',
      'zh-HK': '韓國 KOSPI',
      'zh-CN': '韩国 KOSPI',
      'ko': '한국 KOSPI',
      'ja': '韓国KOSPI'
    },
    country: 'KR'
  },
  
  // Japan Nikkei 225 Futures
  'NI225': {
    name: 'Nikkei 225',
    symbol: 'OSE:NI225',
    displayName: {
      'zh-TW': '日經 225',
      'zh-HK': '日經 225',
      'zh-CN': '日经 225',
      'ko': '니케이 225',
      'ja': '、日経225'
    },
    country: 'JP'
  },
  
  // Hong Kong HSI Futures
  'HSI': {
    name: 'HSI',
    symbol: 'HKEX:HSI',
    displayName: {
      'zh-TW': '香港恆生指數',
      'zh-HK': '香港恆生指數',
      'zh-CN': '香港恒生指数',
      'ko': '홍콩 Hang Seng',
      'ja': '香港Hang Seng'
    },
    country: 'HK'
  },
  
  // China CSI 300
  'CSI300': {
    name: 'CSI 300',
    symbol: 'SSE:000300',
    displayName: {
      'zh-TW': '滬深 300',
      'zh-HK': '滬深 300',
      'zh-CN': '沪深300',
      'ko': 'CSI 300',
      'ja': 'CSI 300'
    },
    country: 'CN'
  }
};

// Default priorities by language
export const defaultPriorities = {
  'zh-TW': ['TAIEX', 'KOSPI', 'NI225', 'ES'],
  'zh-HK': ['HSI', 'TAIEX', 'KOSPI', 'NI225'],
  'zh-CN': ['CSI300', 'TAIEX', 'KOSPI', 'NI225'],
  'ko': ['KOSPI', 'TAIEX', 'NI225', 'ES'],
  'ja': ['NI225', 'TAIEX', 'KOSPI', 'ES']
};

// Get futures widgets for current language
export function getFuturesForLanguage(lang) {
  const priority = defaultPriorities[lang] || defaultPriorities['zh-TW'];
  return priority.map(code => futuresMarkets[code]);
}
```

---

### Task 7: Update main.js with i18n and futures logic

**Objective:** Initialize i18n, render language switcher, render futures widgets

**Files:**
- Modify: `src/main.js`

```javascript
import './i18n/index.js';
import { createLanguageSwitcher } from './components/LanguageSwitcher.js';
import { getFuturesForLanguage, futuresMarkets } from './config/futures.js';

// Initialize app
document.addEventListener('DOMContentLoaded', async () => {
  // Wait for i18n to be ready
  await i18n.init();
  
  const currentLang = i18n.language || 'zh-TW';
  
  // Render language switcher
  const switcherContainer = document.getElementById('language-switcher');
  if (switcherContainer) {
    const switcher = createLanguageSwitcher(currentLang, (newLang) => {
      changeLanguage(newLang);
    });
    switcherContainer.appendChild(switcher);
  }
  
  // Render futures grid
  renderFuturesGrid(currentLang);
  
  // Update SEO meta tags
  updateSEOTags(currentLang);
});

// Language change handler
function changeLanguage(lang) {
  i18n.changeLanguage(lang);
  
  // Update URL
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.pushState({}, '', url);
  
  // Re-render futures with new priority
  renderFuturesGrid(lang);
  
  // Update SEO
  updateSEOTags(lang);
  
  // Update TradingView widget locales
  updateWidgetLocales(lang);
}

// Render futures widgets based on language priority
function renderFuturesGrid(lang) {
  const container = document.getElementById('futures-grid');
  if (!container) return;
  
  const futures = getFuturesForLanguage(lang);
  
  container.innerHTML = futures.map((market, index) => `
    <article class="futures-card ${index === 0 ? 'featured' : ''}">
      <div class="futures-header">
        <h3>${market.displayName[lang]}</h3>
        <span class="futures-country">${market.country}</span>
      </div>
      <div class="futures-widget">
        <div class="tradingview-widget-container">
          <div class="tradingview-widget-container__widget"></div>
          <script type="text/javascript" src="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js" async>
          {
            "symbol": "${market.symbol}",
            "width": "100%",
            "height": "300",
            "locale": "${lang}",
            "dateRange": "1M",
            "colorTheme": "light",
            "isTransparent": true,
            "autosize": true,
            "chart": "advanced"
          }
          </script>
        </div>
      </div>
    </article>
  `).join('');
  
  // Update page language attribute
  document.documentElement.lang = lang;
}

// Update SEO meta tags
function updateSEOTags(lang) {
  const translations = i18n.store.data[lang]?.translation || {};
  
  // Update title
  const titleEl = document.querySelector('title');
  if (titleEl && translations.site?.title) {
    titleEl.textContent = translations.site.title;
  }
  
  // Update meta description
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl && translations.site?.description) {
    descEl.setAttribute('content', translations.site.description);
  }
  
  // Update Open Graph
  document.querySelectorAll('meta[property="og:title"]').forEach(el => {
    el.setAttribute('content', translations.site?.title || '國際股市期貨總覽');
  });
  
  document.querySelectorAll('meta[property="og:description"]').forEach(el => {
    el.setAttribute('content', translations.site?.description || '');
  });
  
  // Update alternate links
  const supportedLangs = ['zh-TW', 'zh-HK', 'zh-CN', 'ko', 'ja'];
  supportedLangs.forEach(l => {
    const link = document.querySelector(`link[hreflang="${l}"]`);
    if (link) {
      const url = new URL(window.location.origin);
      url.searchParams.set('lang', l);
      link.setAttribute('href', url.toString());
    }
  });
}

// Update TradingView widget locales
function updateWidgetLocales(lang) {
  // Map i18n lang to TradingView locale
  const tvLocale = {
    'zh-TW': 'zh_TW',
    'zh-HK': 'zh_TW',
    'zh-CN': 'zh_CN',
    'ko': 'ko',
    'ja': 'ja'
  }[lang] || 'zh_TW';
  
  // Update all TradingView widgets on page
  document.querySelectorAll('.tradingview-widget-container__widget').forEach(widget => {
    // Widgets will reload with new locale on next render
  });
}

console.log('Stock Website initialized with i18n');
```

---

## Phase 3: SEO & Cloudflare Deployment

### Task 8: Create sitemap.xml

**Objective:** Generate sitemap for search engines

**Files:**
- Create: `public/sitemap.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://lstock.org/</loc>
    <changefreq>hourly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://lstock.org/?lang=zh-TW</loc>
    <changefreq>hourly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://lstock.org/?lang=zh-HK</loc>
    <changefreq>hourly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://lstock.org/?lang=zh-CN</loc>
    <changefreq>hourly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://lstock.org/?lang=ko</loc>
    <changefreq>hourly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://lstock.org/?lang=ja</loc>
    <changefreq>hourly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

---

### Task 9: Create robots.txt

**Objective:** Allow search engine crawling

**Files:**
- Create: `public/robots.txt`

```
User-agent: *
Allow: /

Sitemap: https://lstock.org/sitemap.xml
```

---

### Task 10: Configure Cloudflare Pages

**Objective:** Set up deployment configuration for Cloudflare Pages

**Files:**
- Create: `cloudflare/pages.toml` (or _redirects for SPA)

```toml
# Cloudflare Pages configuration
# https://developers.cloudflare.com/pages/platform/serving-pages/

[build]
  command = "npm run build"
  directory = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Or create `public/_redirects`:
```
/*    /index.html   200
```

---

### Task 11: Create SEO checklist file

**Objective:** Document SEO configuration

**Files:**
- Create: `docs/SEO-SETUP.md`

```markdown
# SEO Setup Checklist

## Implemented ✓

- [x] Semantic HTML structure
- [x] Unique title and meta description per language
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] Canonical URLs
- [x] hreflang for multilingual URLs
- [x] Sitemap.xml
- [x] robots.txt
- [x] Static generation for fast load

## To Do (Human Tasks)

- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Verify ownership in Google Search Console
- [ ] Set up Cloudflare Analytics
- [ ] Configure custom domain (lstock.org) in Cloudflare
- [ ] Enable Cloudflare SSL/TLS
- [ ] Set up Cloudflare Page Rules for caching
- [ ] Test with Google Rich Results Test
- [ ] Set up Cloudflare CDN caching rules

## Google Search Console Setup

1. Go to https://search.google.com/search-console
2. Add property: https://lstock.org
3. Verify ownership (DNS or HTML file)
4. Submit sitemap: https://lstock.org/sitemap.xml

## Cloudflare Setup

1. Add site: lstock.org
2. Update nameservers
3. Enable SSL (Flexible or Full)
4. Create Pages project
5. Connect GitHub repository
6. Set build command: npm run build
7. Set output directory: dist

## Performance Optimization

- Enable Cloudflare Auto Minify (JS, CSS, HTML)
- Enable Brotli compression
- Set up Cloudflare Speed optimization
- Consider Cloudflare Workers for edge caching
```

---

## Phase 4: TODO List for Human Tasks

### Task 12: Create human tasks TODO list

**Objective:** Document tasks requiring human intervention

**Files:**
- Create: `TODO-HUMAN.md`

```markdown
# TODO: Human Tasks

## Cloudflare Deployment

- [ ] **Add custom domain lstock.org to Cloudflare**
  - Go to Cloudflare Dashboard → Add site
  - Enter lstock.org
  - Update nameservers at your domain registrar
  
- [ ] **Configure SSL/TLS**
  - Cloudflare Dashboard → SSL/TLS
  - Set mode to "Full" or "Flexible"
  
- [ ] **Connect GitHub repository to Cloudflare Pages**
  - Cloudflare Dashboard → Pages
  - Connect GitHub repo
  - Set build command: `npm run build`
  - Set output directory: `dist`

- [ ] **Set up custom domain in Cloudflare Pages**
  - After deployment, go to Custom domains
  - Add lstock.org

## Search Engine Optimization

- [ ] **Google Search Console**
  - Visit https://search.google.com/search-console
  - Add property: https://lstock.org
  - Verify via DNS TXT record (add in Cloudflare DNS)
  - Submit sitemap: https://lstock.org/sitemap.xml
  
- [ ] **Bing Webmaster Tools**
  - Visit https://www.bing.com/webmasters
  - Add property and verify
  
- [ ] **Google Analytics (optional)**
  - Create GA4 property
  - Add tracking ID to index.html

## Content & Maintenance

- [ ] **Review and customize translations**
  - Edit src/i18n/locales/*.json files
  - Add company-specific content
  
- [ ] **Add Open Graph image**
  - Create og-image.png (1200x630px)
  - Place in public/ folder
  
- [ ] **Set up monitoring**
  - Cloudflare Analytics
  - Uptime monitoring (optional)

## Done ✓

- [x] Project structure and i18n setup
- [x] Language switcher component
- [x] Futures display with language priority
- [x] SEO meta tags (dynamic per language)
- [x] sitemap.xml
- [x] robots.txt
- [x] Cloudflare Pages config (_redirects)
```

---

## Phase 5: Build & Test

### Task 13: Build and verify

**Objective:** Verify the project builds correctly

**Step 1: Run build**

Run: `cd ~/Desktop/mywork/stock-website-report && npm run build`

Expected: Build completes, dist/ folder created

**Step 2: Test locally**

Run: `npm run preview`

Expected: Site loads at http://localhost:4173

**Step 3: Verify language switching**

- Open browser dev console
- Type: `i18n.changeLanguage('ja')`
- Verify language changes, futures reorder

---

## Verification

After completing all tasks, verify:

1. ✓ Language switcher appears in header
2. ✓ Clicking language changes all text on page
3. ✓ Futures section reorders based on language priority
4. ✓ Meta tags update when language changes
5. ✓ hreflang tags present in HTML
6. ✓ Build completes without errors
7. ✓ Preview server works

---

## Notes

- Futures symbols may need adjustment based on TradingView availability
- Geo-detection uses timezone as proxy; for production, consider using a geolocation API
- Cloudflare Pages requires build output in `dist/` folder
- Consider adding more futures markets as needed
