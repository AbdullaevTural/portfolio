const YANDEX_ID_RE = /^\d{1,12}$/
const GA_ID_RE = /^G-[A-Z0-9]{6,20}$/

function isValidYandexId(id: string) {
  return YANDEX_ID_RE.test(id)
}

function isValidGaId(id: string) {
  return GA_ID_RE.test(id)
}

function loadYandexMetrika(yandexId: string) {
  if (!isValidYandexId(yandexId)) return

  const w = window as Window & {
    ym?: ((...args: unknown[]) => void) & { a?: unknown[]; l?: number }
  }
  if (w.ym) return

  ;(function (m: typeof w, e: Document, t: string, r: string, i: 'ym') {
    m[i] =
      m[i] ||
      function (...args: unknown[]) {
        ;(m[i]!.a = m[i]!.a || []).push(args)
      }
    m[i]!.l = Date.now()
    for (let j = 0; j < e.scripts.length; j += 1) {
      if (e.scripts[j].src === r) return
    }
    const k = e.createElement(t) as HTMLScriptElement
    const a = e.getElementsByTagName(t)[0]
    k.async = true
    k.src = r
    a.parentNode?.insertBefore(k, a)
  })(w, document, 'script', `https://mc.yandex.ru/metrika/tag.js?id=${yandexId}`, 'ym')

  w.ym?.(yandexId, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    // Session replay off: reduces risk of capturing contact form input.
    webvisor: false,
  })
}

function loadGoogleAnalytics(gaId: string) {
  if (!isValidGaId(gaId)) return

  const w = window as Window & {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
  if (w.gtag) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`
  document.head.appendChild(script)

  w.dataLayer = w.dataLayer || []
  function gtag(...args: unknown[]) {
    w.dataLayer?.push(args)
  }
  w.gtag = gtag
  gtag('js', new Date())
  gtag('config', gaId, { anonymize_ip: true })
}

function loadAnalytics() {
  const config = useRuntimeConfig()
  const yandexId = String(config.public.yandexMetrikaId || '').trim()
  const gaId = String(config.public.googleAnalyticsId || '').trim()

  if (yandexId) loadYandexMetrika(yandexId)
  if (gaId) loadGoogleAnalytics(gaId)
}

export default defineNuxtPlugin(() => {
  if (!import.meta.client) return

  const { choice, load, isAccepted } = useCookieConsent()
  load()

  const maybeLoad = () => {
    if (isAccepted.value) loadAnalytics()
  }

  maybeLoad()

  window.addEventListener('cookie-consent', ((event: Event) => {
    const detail = (event as CustomEvent<string>).detail
    if (detail === 'accepted') loadAnalytics()
  }) as EventListener)

  watch(choice, () => {
    maybeLoad()
  })
})
