import { resolveSiteUrl } from '../utils/siteUrl'

export default defineEventHandler((event) => {
  const siteUrl = resolveSiteUrl(event)

  const body = `User-agent: *
Allow: /

User-agent: Yandex
Allow: /

User-agent: Googlebot
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return body
})
