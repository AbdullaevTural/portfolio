export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')
  const sitemapLine = siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml` : 'Sitemap: /sitemap.xml'

  const body = `User-agent: *
Allow: /

User-agent: Yandex
Allow: /

User-agent: Googlebot
Allow: /

${sitemapLine}
`

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return body
})
