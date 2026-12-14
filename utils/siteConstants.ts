/** Canonical production origin (no trailing slash). */
export const DEFAULT_SITE_URL = 'https://www.2ral.online'

/** Russian stays unprefixed. Other locales use /{code}. */
export const SITE_LOCALES = [
  { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.json', og: 'ru_RU', labelKey: 'nav.langRu' },
  { code: 'az', language: 'az-AZ', name: 'Azərbaycanca', file: 'az.json', og: 'az_AZ', labelKey: 'nav.langAz' },
  { code: 'en', language: 'en-US', name: 'English', file: 'en.json', og: 'en_US', labelKey: 'nav.langEn' },
] as const

export const DEFAULT_LOCALE = 'ru'

export type SiteLocaleCode = (typeof SITE_LOCALES)[number]['code']

export function localePrefix(code: string) {
  return code === DEFAULT_LOCALE ? '' : `/${code}`
}

export function prefixedPath(code: string, path: string) {
  const prefix = localePrefix(code)
  if (!prefix) return path
  return path === '/' ? prefix : `${prefix}${path}`
}

export function absoluteUrl(siteUrl: string, path: string) {
  return path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`
}

export function normalizeSiteUrl(value: string | undefined | null) {
  return String(value || '')
    .trim()
    .replace(/\/$/, '')
}
