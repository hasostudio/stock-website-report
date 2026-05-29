// Vite plugin: generate static HTML files per locale for SEO
// Each locale gets its own pre-rendered index.html with static meta tags
// so search engines can crawl all language variants without JavaScript

import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const PROJECT_ROOT = resolve(__dirname, '..')

const LOCALES = ['zh-TW', 'zh-HK', 'ko', 'ja']
const PER_LOCALE_META = {
  'zh-TW': {
    lang: 'zh-Hant',
    title: '國際股市期貨總覽 | 台股、韓股、日股、美股期貨即時報價',
    description: '全球主要指數期貨報價與圖表，包括台股期貨、韓國KOSPI期貨、日本日經期貨、美股納斯達克期貨。支援台灣、港澳、韓國、日本。',
    ogImage: 'https://lstock.org/og-image.png',
    keywords: '期貨,股票,台灣期貨,韓國期貨,日本期貨,美股期貨,TradingView,期貨行情',
  },
  'zh-HK': {
    lang: 'zh-Hant',
    title: '國際股市期貨概覽 | 港股、台股、韓股、日股期貨即時報價',
    description: '全球主要指數期貨報價與圖表，包括港股期貨、台股期貨、韓國KOSPI期貨、日本日經期貨。支援香港、台灣、韓國、日本。',
    ogImage: 'https://lstock.org/og-image.png',
    keywords: '期貨,股票,香港期貨,台灣期貨,韓國期貨,日本期貨,TradingView,期貨行情',
  },
  'ko': {
    lang: 'ko',
    title: '국제 주식 선물 개요 | 한국, 일본, 대만, 미국 지수 선물 실시간 시세',
    description: '글로벌 주요 지수 선물 시세 및 차트 - 한국 KOSPI 선물, 일본 니케이 선물, 대만 TAIFEX 선물, 미국 나스닥 선물 포함. 한국/일본/대만/홍콩 지원.',
    ogImage: 'https://lstock.org/og-image.png',
    keywords: '주식선물,코스피선물,닛케이선물,대만선물,나스닥선물,TradingView',
  },
  'ja': {
    lang: 'ja',
    title: '国際株式先物概要 | 日本・韓国・台湾・米国の指数先物リアルタイム価格',
    description: 'グローバル主要指数先物の価格とチャート - 日経225先物、TOPIX先物、台湾加権指数先物、NASDAQ先物。日本語対応。日本・韓国・、台湾・香港対応。',
    ogImage: 'https://lstock.org/og-image.png',
    keywords: '先物,日経225先物,TOPIX先物,台湾加权指数先物,NASDAQ先物,TradingView',
  },
}

function localesPlugin() {
  return {
    name: 'vite-plugin-seo-locales',
    closeBundle() {
      const distDir = resolve(PROJECT_ROOT, 'dist')
      const indexPath = resolve(distDir, 'index.html')
      const indexHtml = readFileSync(indexPath, 'utf-8')

      for (const locale of LOCALES) {
        const meta = PER_LOCALE_META[locale]
        const localeDir = resolve(distDir, locale)
        mkdirSync(localeDir, { recursive: true })

        let localeHtml = indexHtml
          .replace(/<html[^>]*>/, `<html lang="${meta.lang}">`)
          .replace(/<title[^>]*>.*?<\/title>/, `<title>${meta.title}</title>`)
          .replace(
            /<meta name="description"[^>]*>/,
            `<meta name="description" content="${meta.description}">`
          )
          .replace(
            /<meta name="keywords"[^>]*>/,
            `<meta name="keywords" content="${meta.keywords}">`
          )
          .replace(
            /<meta property="og:title"[^>]*>/,
            `<meta property="og:title" content="${meta.title}">`
          )
          .replace(
            /<meta property="og:description"[^>]*>/,
            `<meta property="og:description" content="${meta.description}">`
          )
          .replace(
            /<meta property="og:image"[^>]*>/,
            `<meta property="og:image" content="${meta.ogImage}">`
          )
          .replace(
            /<meta name="twitter:title"[^>]*>/,
            `<meta name="twitter:title" content="${meta.title}">`
          )
          .replace(
            /<meta name="twitter:description"[^>]*>/,
            `<meta name="twitter:description" content="${meta.description}">`
          )
          .replace(
            /<link rel="canonical"[^>]*>/,
            `<link rel="canonical" href="https://lstock.org/${locale}/">`
          )
          .replace(
            /<script type="module"[^>]*>/,
            `<script type="module">window.__INIT_LANG__ = '${locale}';</script>\n$&`
          )

        writeFileSync(resolve(localeDir, 'index.html'), localeHtml)
      }

      // Update root index.html with zh-TW default
      const defaultMeta = PER_LOCALE_META['zh-TW']
      let rootHtml = indexHtml
        .replace(/<html[^>]*>/, `<html lang="${defaultMeta.lang}">`)
        .replace(
          /<link rel="canonical"[^>]*>/,
          `<link rel="canonical" href="https://lstock.org/">`
        )

      writeFileSync(indexPath, rootHtml)
    },
  }
}

export default localesPlugin