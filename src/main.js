// Stock Website Report — Main Entry Point
// Multilingual support with i18n, futures display, and geo-detection

import { createLanguageSwitcher, updateLanguageSwitcher } from './components/LanguageSwitcher.js';
import { getFuturesForLanguage } from './config/futures.js';
import i18n, { detectUserLanguage } from './i18n/index.js';

// Current language
let currentLang = 'zh-TW';

// Initialize app
document.addEventListener('DOMContentLoaded', async () => {
  // Wait for i18n to be ready
  await i18n.init();
  
  // Get current language from URL or detection
  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = urlParams.get('lang');
  
  if (urlLang && ['zh-TW', 'zh-HK', 'zh-CN', 'ko', 'ja'].includes(urlLang)) {
    currentLang = urlLang;
    await i18n.changeLanguage(currentLang);
  } else {
    // Try browser detection first
    const detected = i18n.services.languageDetector.detect();
    if (detected) {
      currentLang = detected;
    } else {
      // Fall back to geo-detection
      currentLang = detectUserLanguage();
    }
  }
  
  // Render language switcher
  const switcherContainer = document.getElementById('language-switcher');
  if (switcherContainer) {
    const switcher = createLanguageSwitcher(currentLang, (newLang) => {
      changeLanguage(newLang);
    });
    switcherContainer.appendChild(switcher);
  }
  
  // Apply initial translations
  applyTranslations(currentLang);
  
  // Render futures in 焦點圖表 (Featured Chart) section
  renderFuturesWidget(currentLang);
  
  // Update SEO meta tags
  updateSEOTags(currentLang);
  
  // Update document lang attribute
  document.documentElement.lang = currentLang;
  
  console.log('Stock Website initialized with language:', currentLang);
});

// Language change handler
async function changeLanguage(lang) {
  currentLang = lang;
  
  await i18n.changeLanguage(lang);
  
  // Update URL without reload
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.pushState({}, '', url);
  
  // Update language switcher UI
  const switcherContainer = document.getElementById('language-switcher');
  if (switcherContainer) {
    updateLanguageSwitcher(switcherContainer, lang);
  }
  
  // Apply translations to page
  applyTranslations(lang);
  
  // Re-render futures with new priority
  renderFuturesWidget(lang);
  
  // Update SEO
  updateSEOTags(lang);
  
  // Update document lang attribute
  document.documentElement.lang = lang;
}

// Apply translations to all elements with data-i18n attribute
function applyTranslations(lang) {
  const translations = i18n.store.data[lang]?.translation || {};
  
  // Helper function to get nested translation
  const t = (key) => {
    const keys = key.split('.');
    let value = translations;
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };
  
  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    if (translation && translation !== key) {
      el.textContent = translation;
    }
  });
  
  // Update elements with data-i18n-content attribute (for content)
  document.querySelectorAll('[data-i18n-content]').forEach(el => {
    const key = el.getAttribute('data-i18n-content');
    const translation = t(key);
    if (translation && translation !== key) {
      el.setAttribute('content', translation);
    }
  });
  
  // Update elements with data-i18n-title attribute
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    const translation = t(key);
    if (translation && translation !== key) {
      el.setAttribute('title', translation);
    }
  });
}

// Render futures widget in 焦點圖表 section using TradingView Symbol Overview
function renderFuturesWidget(lang) {
  const container = document.getElementById('futures-widget');
  if (!container) return;
  
  const futures = getFuturesForLanguage(lang);
  
  // Get translations
  const translations = i18n.store.data[lang]?.translation || {};
  const t = (key) => {
    const keys = key.split('.');
    let value = translations;
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };
  
  // Build symbols array for symbol-overview widget
  const symbols = futures.map(market => {
    return [market.displayName[lang], `${market.symbol}|1D`];
  });
  
  const tvLocale = getTVLocale(lang);
  
  // Render TradingView Symbol Overview widget with futures
  container.innerHTML = `
    <div class="tradingview-widget-container" style="height:100%;width:100%">
      <div class="tradingview-widget-container__widget"></div>
      <script type="text/javascript" src="https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js" async>
      {
        "symbols": ${JSON.stringify(symbols)},
        "chartOnly": false,
        "width": "100%",
        "height": "100%",
        "locale": "${tvLocale}",
        "colorTheme": "light",
        "autosize": true,
        "showVolume": false,
        "showMA": false,
        "hideDateRanges": false,
        "hideMarketStatus": false,
        "hideSymbolLogo": false,
        "scalePosition": "right",
        "scaleMode": "Normal",
        "fontFamily": "-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
        "fontSize": "10",
        "noTimeScale": false,
        "valuesTracking": "1",
        "changeMode": "price-and-percent",
        "chartType": "area",
        "maLineColor": "#2962FF",
        "maLineWidth": 1,
        "maLength": 9,
        "lineWidth": 2,
        "lineType": 0,
        "dateRanges": ["1d|1", "1m|30", "3m|60", "12m|1D", "60m|1W", "all|1M"]
      }
      </script>
    </div>
  `;
}

// Map i18n lang to TradingView locale
function getTVLocale(lang) {
  const mapping = {
    'zh-TW': 'zh_TW',
    'zh-HK': 'zh_TW',
    'zh-CN': 'zh_CN',
    'ko': 'ko',
    'ja': 'ja'
  };
  return mapping[lang] || 'zh_TW';
}

// Update SEO meta tags
function updateSEOTags(lang) {
  const translations = i18n.store.data[lang]?.translation || {};
  const t = (key) => {
    const keys = key.split('.');
    let value = translations;
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };
  
  // Update title
  const titleEl = document.querySelector('title');
  if (titleEl) {
    const title = t('site.title');
    if (title && title !== 'site.title') {
      titleEl.textContent = title;
    }
  }
  
  // Update meta description
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) {
    const desc = t('site.description');
    if (desc && desc !== 'site.description') {
      descEl.setAttribute('content', desc);
    }
  }
  
  // Update Open Graph title
  document.querySelectorAll('meta[property="og:title"]').forEach(el => {
    const title = t('site.title');
    if (title && title !== 'site.title') {
      el.setAttribute('content', title);
    }
  });
  
  // Update Open Graph description
  document.querySelectorAll('meta[property="og:description"]').forEach(el => {
    const desc = t('site.description');
    if (desc && desc !== 'site.description') {
      el.setAttribute('content', desc);
    }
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

console.log('Stock Website Report initialized');
