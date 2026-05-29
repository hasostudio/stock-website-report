import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import locale files
import zhTW from './locales/zh-TW.json';
import zhHK from './locales/zh-HK.json';
import zhCN from './locales/zh-CN.json';
import ko from './locales/ko.json';
import ja from './locales/ja.json';

const resources = {
  'zh-TW': { translation: zhTW },
  'zh-HK': { translation: zhHK },
  'zh-CN': { translation: zhCN },
  'ko': { translation: ko },
  'ja': { translation: ja }
};

// Initialize i18next
i18next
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
    }
  });

// Geo-detection function (using timezone as proxy)
export function detectUserLanguage() {
  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    
    // Map timezone to language
    if (timezone.includes('Taipei') || timezone.includes('Asia/Taipei')) return 'zh-TW';
    if (timezone.includes('Hongkong') || timezone.includes('Asia/Hong_Kong')) return 'zh-HK';
    if (timezone.includes('Seoul') || timezone.includes('Asia/Seoul')) return 'ko';
    if (timezone.includes('Tokyo') || timezone.includes('Asia/Tokyo')) return 'ja';
    if (timezone.includes('Shanghai') || timezone.includes('Asia/Shanghai')) return 'zh-CN';
  } catch (e) {
    console.warn('Could not detect timezone:', e);
  }
  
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

export default i18next;
