import { getSite } from '~/data/content'
import { DEFAULT_SITE_URL, normalizeSiteUrl, SITE_LOCALES } from '~/utils/siteConstants'

type SeoInput = {
  title?: string
  description?: string
  path?: string
  type?: 'website' | 'profile' | 'article'
}

export function useSiteSeo(input: SeoInput = {}) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const { locale, t } = useI18n()
  const localePath = useLocalePath()
  const switchLocalePath = useSwitchLocalePath()

  const appLocale = computed(() => {
    const match = SITE_LOCALES.find((item) => item.code === locale.value)
    return match ?? SITE_LOCALES[0]
  })
  const site = computed(() => getSite(appLocale.value.code))

  const siteUrl = computed(
    () => normalizeSiteUrl(String(config.public.siteUrl || '')) || DEFAULT_SITE_URL,
  )

  const localizedPath = computed(() => {
    if (input.path) {
      return localePath(input.path)
    }
    return route.fullPath.split('?')[0] || '/'
  })

  const absolute = (path: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`
    if (!siteUrl.value) return normalized
    if (normalized === '/') return `${siteUrl.value}/`
    return `${siteUrl.value}${normalized}`
  }

  const canonical = computed(() => absolute(localizedPath.value))
  const alternates = computed(() =>
    SITE_LOCALES.map((item) => ({
      hreflang: item.code,
      href: absolute(switchLocalePath(item.code) || (item.code === 'ru' ? '/' : `/${item.code}`)),
    })),
  )
  const ogImage = computed(() => absolute('/og-image.jpg'))

  const title = computed(
    () =>
      input.title ||
      t('seo.homeTitle', { name: site.value.name, role: site.value.role }),
  )
  const description = computed(
    () => input.description || `${site.value.headline} ${site.value.summary}`.slice(0, 300),
  )

  useSeoMeta({
    title: () => title.value,
    description: () => description.value,
    ogTitle: () => title.value,
    ogDescription: () => description.value,
    ogType: input.type || 'website',
    ogUrl: () => canonical.value,
    ogLocale: () => appLocale.value.og,
    ogLocaleAlternate: () =>
      SITE_LOCALES.filter((item) => item.code !== appLocale.value.code).map((item) => item.og),
    ogSiteName: () => site.value.name,
    ogImage: () => ogImage.value,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogImageAlt: () => site.value.fullName,
    twitterCard: 'summary_large_image',
    twitterTitle: () => title.value,
    twitterDescription: () => description.value,
    twitterImage: () => ogImage.value,
  })

  useHead(() => {
    const links: Array<Record<string, string>> = [
      { rel: 'canonical', href: canonical.value },
      { rel: 'describedby', href: '/llms.txt' },
    ]

    if (siteUrl.value) {
      links.push(
        ...alternates.value.map((item) => ({
          rel: 'alternate',
          hreflang: item.hreflang,
          href: item.href,
        })),
        {
          rel: 'alternate',
          hreflang: 'x-default',
          href: alternates.value.find((item) => item.hreflang === 'ru')?.href || canonical.value,
        },
      )
    }

    const script = siteUrl.value
      ? [
          {
            type: 'application/ld+json',
            children: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: site.value.fullName,
              alternateName: [site.value.name, 'Турал Абдуллаев', 'Tural Abdullayev'],
              jobTitle: site.value.role,
              description: site.value.summary,
              url: siteUrl.value,
              image: ogImage.value,
              email: site.value.email,
              telephone: site.value.phones.map((item) => item.href),
              nationality: {
                '@type': 'Country',
                name: 'Russia',
              },
              knowsLanguage: site.value.languages.map((item) => item.name),
              sameAs: site.value.socials
                .map((item) => item.href)
                .filter((href) => href.startsWith('http')),
              knowsAbout: [
                'Vue 3',
                'Nuxt',
                'TypeScript',
                'AI-assisted development',
                'Bitrix',
                'WordPress',
                'SEO',
                'llms.txt',
              ],
            }),
          },
        ]
      : []

    return {
      htmlAttrs: {
        lang: appLocale.value.code,
      },
      link: links,
      script,
      meta: [
        { name: 'author', content: site.value.name },
        { name: 'geo.region', content: 'RU-SPE' },
        { name: 'geo.placename', content: 'Saint Petersburg' },
        { name: 'content-language', content: appLocale.value.code },
        ...(config.public.yandexVerification
          ? [{ name: 'yandex-verification', content: String(config.public.yandexVerification) }]
          : []),
        ...(config.public.googleSiteVerification
          ? [
              {
                name: 'google-site-verification',
                content: String(config.public.googleSiteVerification),
              },
            ]
          : []),
      ],
    }
  })
}
