import { getSite } from '~/data/content'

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

  const appLocale = computed(() => (locale.value === 'az' ? 'az' : 'ru'))
  const site = computed(() => getSite(appLocale.value))

  const siteUrl = computed(() => String(config.public.siteUrl || '').replace(/\/$/, ''))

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
  const ruUrl = computed(() => absolute(switchLocalePath('ru') || '/'))
  const azUrl = computed(() => absolute(switchLocalePath('az') || '/az'))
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
    ogLocale: () => (appLocale.value === 'az' ? 'az_AZ' : 'ru_RU'),
    ogLocaleAlternate: () => (appLocale.value === 'az' ? ['ru_RU'] : ['az_AZ']),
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
        { rel: 'alternate', hreflang: 'ru', href: ruUrl.value },
        { rel: 'alternate', hreflang: 'az', href: azUrl.value },
        { rel: 'alternate', hreflang: 'x-default', href: ruUrl.value },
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
        lang: appLocale.value === 'az' ? 'az' : 'ru',
      },
      link: links,
      script,
      meta: [
        { name: 'author', content: site.value.name },
        { name: 'geo.region', content: 'RU-SPE' },
        { name: 'geo.placename', content: 'Saint Petersburg' },
        { name: 'content-language', content: appLocale.value },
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
