import Lenis from 'lenis'

export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Editorial ease — matches site motion (cubic-bezier 0.22, 1, 0.36, 1)
  const easeEditorial = (t: number) => 1 - Math.pow(1 - t, 3.2)

  // Lenis drives scroll on the main thread in the same frame the WebGL
  // lightform renders, so the fixed canvas never lags behind the DOM.
  const lenis = reduced
    ? null
    : new Lenis({
        autoRaf: false,
        lerp: 0.12,
        smoothWheel: true,
        anchors: false,
      })

  if (lenis) {
    // Registered before any scene mounts, so it runs first in every frame
    const raf = (time: number) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  }

  const animateScrollTo = (targetY: number, duration = 980) => {
    if (Math.abs(targetY - window.scrollY) < 1) return

    if (lenis) {
      lenis.scrollTo(targetY, { duration: duration / 1000, easing: easeEditorial })
      return
    }
    window.scrollTo({ top: targetY, behavior: 'auto' })
  }

  const resolveTargetY = (hash: string) => {
    const id = decodeURIComponent(hash.replace(/^#/, ''))
    if (!id) return null
    const el = document.getElementById(id)
    if (!el) return null
    const top = el.getBoundingClientRect().top + window.scrollY
    const headerOffset = 88
    return Math.max(0, top - headerOffset)
  }

  const onClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null
    const anchor = target?.closest?.('a[href*="#"]') as HTMLAnchorElement | null
    if (!anchor || event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const url = new URL(anchor.href, window.location.href)
    if (url.origin !== window.location.origin) return
    if (url.pathname !== window.location.pathname) return
    if (!url.hash || url.hash === '#') return

    const y = resolveTargetY(url.hash)
    if (y == null) return

    event.preventDefault()
    history.pushState(null, '', url.hash)
    animateScrollTo(y)
  }

  document.addEventListener('click', onClick)

  if (window.location.hash) {
    const y = resolveTargetY(window.location.hash)
    if (y != null) {
      requestAnimationFrame(() => animateScrollTo(y, reduced ? 0 : 1100))
    }
  }

  return {
    provide: { lenis },
  }
})
