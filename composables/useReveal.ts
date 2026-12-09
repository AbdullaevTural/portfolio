type RevealOptions = {
  rootMargin?: string
  threshold?: number
  /** Query for staggered children inside the observed root */
  itemSelector?: string
}

/**
 * Editorial scroll reveal: root + staggered `.reveal-item` children.
 */
export function useReveal(options: RevealOptions | string = {}) {
  const opts: RevealOptions =
    typeof options === 'string' ? { rootMargin: options } : options

  const rootMargin = opts.rootMargin ?? '0px 0px -12% 0px'
  const threshold = opts.threshold ?? 0.14
  const itemSelector = opts.itemSelector ?? '.reveal-item'

  const el = ref<HTMLElement | null>(null)

  onMounted(() => {
    const node = el.value
    if (!node) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const items = Array.from(node.querySelectorAll<HTMLElement>(itemSelector))

    const show = (target: Element) => {
      target.classList.add('is-visible')
      if (target === node) {
        items.forEach((item, index) => {
          item.style.setProperty('--reveal-delay', `${Math.min(index * 90, 720)}ms`)
          // Stagger after parent becomes visible
          window.requestAnimationFrame(() => item.classList.add('is-visible'))
        })
      }
    }

    if (reduced || typeof IntersectionObserver === 'undefined') {
      show(node)
      return
    }

    // If already in view (e.g. hero after splash), reveal without waiting a frame of blank UI
    const rect = node.getBoundingClientRect()
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0
    if (inView) {
      show(node)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          show(entry.target)
          observer.unobserve(entry.target)
        }
      },
      { rootMargin, threshold },
    )

    observer.observe(node)
    onBeforeUnmount(() => observer.disconnect())
  })

  return el
}
