// https://nuxt.com/docs/api/configuration/nuxt-config
import { DEFAULT_SITE_URL, normalizeSiteUrl, SITE_LOCALES } from './utils/siteConstants'

const isProd = process.env.NODE_ENV === 'production'
const siteUrl = normalizeSiteUrl(process.env.NUXT_PUBLIC_SITE_URL) || DEFAULT_SITE_URL

const securityHeaders = {
  'content-security-policy': [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "img-src 'self' data: https: blob:",
    "font-src 'self' data: https://fonts.gstatic.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' blob: https://mc.yandex.ru https://mc.yandex.com https://www.googletagmanager.com",
    "connect-src 'self' https://api.emailjs.com https://mc.yandex.ru https://mc.yandex.com wss://mc.yandex.ru https://www.google-analytics.com https://www.googletagmanager.com https://fonts.googleapis.com https://fonts.gstatic.com",
    "frame-src 'self' https://mc.yandex.ru https://mc.yandex.com",
    "worker-src 'self' blob:",
    'upgrade-insecure-requests',
  ].join('; '),
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'x-frame-options': 'DENY',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'x-dns-prefetch-control': 'off',
}

export default defineNuxtConfig({
  compatibilityDate: '2025-01-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/fonts', '@nuxtjs/i18n', '@tresjs/nuxt'],
  css: ['~/assets/css/main.css'],
  nitro: {
    // Hide framework fingerprint (was: X-Powered-By: Nuxt)
    poweredByHeader: false,
  },
  runtimeConfig: {
    emailjsServiceId: process.env.NUXT_EMAILJS_SERVICE_ID || '',
    emailjsTemplateId: process.env.NUXT_EMAILJS_TEMPLATE_ID || '',
    emailjsPublicKey: process.env.NUXT_EMAILJS_PUBLIC_KEY || '',
    public: {
      siteUrl,
      yandexVerification: process.env.NUXT_PUBLIC_YANDEX_VERIFICATION || '8e43f74775843a20',
      googleSiteVerification: process.env.NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
      yandexMetrikaId: process.env.NUXT_PUBLIC_YANDEX_METRIKA_ID || '113019185',
      googleAnalyticsId: process.env.NUXT_PUBLIC_GOOGLE_ANALYTICS_ID || '',
    },
  },
  routeRules: {
    '/**': {
      headers: securityHeaders,
    },
  },
  i18n: {
    locales: SITE_LOCALES.map(({ code, language, name, file }) => ({
      code,
      language,
      name,
      file,
    })),
    defaultLocale: 'ru',
    lazy: true,
    langDir: 'locales',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      alwaysRedirect: false,
      fallbackLocale: 'ru',
      redirectOn: 'root',
      useCookie: true,
      cookieKey: 'portfolio_lang',
      cookieSecure: isProd,
    },
    baseUrl: siteUrl,
  },
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
  },
  fonts: {
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [400, 500, 600] },
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [300, 400, 500] },
      { name: 'IBM Plex Mono', provider: 'google', weights: [400, 500] },
    ],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Турал Абдуллаев — Frontend / AI Developer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#08080A' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/favicon.svg' },
        { rel: 'describedby', href: '/llms.txt' },
      ],
    },
  },
})

