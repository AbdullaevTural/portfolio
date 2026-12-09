export type CookieConsentChoice = 'accepted' | 'rejected'

const STORAGE_KEY = 'portfolio_cookie_consent'

export function useCookieConsent() {
  const choice = useState<CookieConsentChoice | null>('cookie-consent', () => null)
  const ready = useState('cookie-consent-ready', () => false)

  const load = () => {
    if (!import.meta.client) return
    const stored = window.localStorage.getItem(STORAGE_KEY)
    choice.value = stored === 'accepted' || stored === 'rejected' ? stored : null
    ready.value = true
  }

  const accept = () => {
    choice.value = 'accepted'
    if (import.meta.client) {
      window.localStorage.setItem(STORAGE_KEY, 'accepted')
      window.dispatchEvent(new CustomEvent('cookie-consent', { detail: 'accepted' }))
    }
  }

  const reject = () => {
    choice.value = 'rejected'
    if (import.meta.client) {
      window.localStorage.setItem(STORAGE_KEY, 'rejected')
      window.dispatchEvent(new CustomEvent('cookie-consent', { detail: 'rejected' }))
    }
  }

  return {
    choice,
    ready,
    load,
    accept,
    reject,
    isAccepted: computed(() => choice.value === 'accepted'),
  }
}
