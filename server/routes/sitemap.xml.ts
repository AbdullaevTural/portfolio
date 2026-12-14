import { projects } from '~/data/projects'
import { absoluteUrl, prefixedPath, SITE_LOCALES } from '~/utils/siteConstants'
import { resolveSiteUrl } from '../utils/siteUrl'

export default defineEventHandler((event) => {
  const siteUrl = resolveSiteUrl(event)

  const staticRoutes = ['/', '/privacy-policy']
  const workRoutes = projects.map((project) => `/work/${project.slug}`)
  const paths = [...staticRoutes, ...workRoutes]

  const alternatesFor = (path: string) => [
    ...SITE_LOCALES.map((locale) => ({
      hreflang: locale.code,
      href: absoluteUrl(siteUrl, prefixedPath(locale.code, path)),
    })),
    { hreflang: 'x-default', href: absoluteUrl(siteUrl, path) },
  ]

  const entries = SITE_LOCALES.flatMap((locale) =>
    paths.map((path) => ({
      loc: absoluteUrl(siteUrl, prefixedPath(locale.code, path)),
      alternates: alternatesFor(path),
    })),
  )

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <changefreq>weekly</changefreq>
${entry.alternates
  .map(
    (alt) =>
      `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`,
  )
  .join('\n')}
  </url>`,
  )
  .join('\n')}
</urlset>`

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=3600, s-maxage=3600')
  return body
})
