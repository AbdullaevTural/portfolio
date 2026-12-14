import type { H3Event } from 'h3'
import { DEFAULT_SITE_URL, normalizeSiteUrl } from '../../utils/siteConstants'

export { DEFAULT_SITE_URL }

/** Resolve public origin: runtimeConfig → request URL → hardcoded fallback. */
export function resolveSiteUrl(event: H3Event) {
  const config = useRuntimeConfig(event)
  const fromConfig = normalizeSiteUrl(String(config.public.siteUrl || ''))
  if (fromConfig) return fromConfig

  try {
    const url = getRequestURL(event, { xForwardedHost: true })
    if (url?.origin) return normalizeSiteUrl(url.origin)
  } catch {
    // ignore malformed host headers
  }

  return DEFAULT_SITE_URL
}
