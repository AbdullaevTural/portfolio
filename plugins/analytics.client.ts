const GA_ID_RE = /^G-[A-Z0-9]{6,20}$/

function isValidGaId(id: string) {
  return GA_ID_RE.test(id)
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
  const gaId = String(config.public.googleAnalyticsId || '').trim()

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
