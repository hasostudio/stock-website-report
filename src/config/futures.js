// Futures market configurations with TradingView symbols
// Using INDEX symbols that work with TradingView's symbol-overview widget
export const futuresMarkets = {
  // NASDAQ E-mini (CME) - using INDEX:SPX as fallback (continuous)
  'ES': {
    name: 'S&P 500',
    symbol: 'FOREXCOM:SPXUSD',
    displayName: {
      'zh-TW': 'S&P 500 期貨',
      'zh-HK': 'S&P 500 期貨',
      'zh-CN': 'S&P 500 期货',
      'ko': 'S&P 500 선물',
      'ja': 'S&P 500  先物'
    },
    country: 'US',
    flag: '🇺🇸'
  },
  
  // Taiwan Taiex - using INDEX:TAIEX
  'TAIEX': {
    name: 'Taiwan Taiex',
    symbol: 'INDEX:TAIEX',
    displayName: {
      'zh-TW': '台灣加權指數',
      'zh-HK': '台灣加權指數',
      'zh-CN': '台湾加权指数',
      'ko': '대만 가중지수',
      'ja': '台湾加重指数'
    },
    country: 'TW',
    flag: '🇹🇼'
  },
  
  // Korea KOSPI - using INDEX:KSIC
  'KOSPI': {
    name: 'KOSPI',
    symbol: 'INDEX:KSIC',
    displayName: {
      'zh-TW': '韓國 KOSPI',
      'zh-HK': '韓國 KOSPI',
      'zh-CN': '韩国 KOSPI',
      'ko': '한국 KOSPI',
      'ja': '韓国KOSPI'
    },
    country: 'KR',
    flag: '🇰🇷'
  },
  
  // Japan Nikkei 225 - using INDEX:NKY
  'NI225': {
    name: 'Nikkei 225',
    symbol: 'INDEX:NKY',
    displayName: {
      'zh-TW': '日經 225',
      'zh-HK': '日經 225',
      'zh-CN': '日经 225',
      'ko': '니케이 225',
      'ja': '日経225'
    },
    country: 'JP',
    flag: '🇯🇵'
  },
  
  // Hong Kong HSI - using INDEX:HSI
  'HSI': {
    name: 'HSI',
    symbol: 'INDEX:HSI',
    displayName: {
      'zh-TW': '香港恆生指數',
      'zh-HK': '香港恆生指數',
      'zh-CN': '香港恒生指数',
      'ko': '홍콩 Hang Seng',
      'ja': '香港Hang Seng'
    },
    country: 'HK',
    flag: '🇭🇰'
  },
  
  // China CSI 300 - using SSE:000300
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
    country: 'CN',
    flag: '🇨🇳'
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
