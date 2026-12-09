import { projects } from '~/data/projects'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')
  if (!siteUrl) {
    throw createError({
      statusCode: 503,
      statusMessage: 'NUXT_PUBLIC_SITE_URL is not configured',
    })
  }

  const staticRoutes = ['/', '/privacy-policy']
  const workRoutes = projects.map((project) => `/work/${project.slug}`)
  const ruRoutes = [...staticRoutes, ...workRoutes]
  const azRoutes = ruRoutes.map((path) => (path === '/' ? '/az' : `/az${path}`))

  const entries = [
    ...ruRoutes.map((path) => ({
      loc: path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`,
      alternates: [
        { hreflang: 'ru', href: path === '/' ? `${siteUrl}/` : `${siteUrl}${path}` },
        { hreflang: 'az', href: path === '/' ? `${siteUrl}/az` : `${siteUrl}/az${path}` },
        { hreflang: 'x-default', href: path === '/' ? `${siteUrl}/` : `${siteUrl}${path}` },
      ],
    })),
    ...azRoutes.map((path) => {
      const ruPath = path === '/az' ? '/' : path.replace(/^\/az/, '') || '/'
      return {
        loc: `${siteUrl}${path}`,
        alternates: [
          { hreflang: 'ru', href: ruPath === '/' ? `${siteUrl}/` : `${siteUrl}${ruPath}` },
          { hreflang: 'az', href: `${siteUrl}${path}` },
          { hreflang: 'x-default', href: ruPath === '/' ? `${siteUrl}/` : `${siteUrl}${ruPath}` },
        ],
      }
    }),
  ]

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
  return body
})
