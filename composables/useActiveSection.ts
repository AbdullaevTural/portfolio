/**
 * Tracks which page section sits in the reading band of the viewport
 * and whether the user has scrolled past the hero.
 */
export function useActiveSection(sectionIds: MaybeRefOrGetter<readonly string[]>, heroId = 'hero') {
  const route = useRoute()
  const activeId = ref<string | null>(null)
  const pastHero = ref(false)

  let observer: IntersectionObserver | null = null
  let frame = 0

  const measureHero = () => {
    frame = 0
    const hero = document.getElementById(heroId)
    const threshold = hero ? hero.offsetTop + hero.offsetHeight * 0.6 : 48
    pastHero.value = window.scrollY > threshold
  }

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(measureHero)
  }

  const disconnect = () => {
    observer?.disconnect()
    observer = null
  }

  const observe = () => {
    disconnect()
    activeId.value = null
    const elements = toValue(sectionIds)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!elements.length) return

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length) activeId.value = visible[visible.length - 1].target.id
      },
      // A thin band just above the middle of the viewport decides the active section
      { rootMargin: '-40% 0px -55% 0px' },
    )
    elements.forEach((el) => observer?.observe(el))
  }

  onMounted(() => {
    measureHero()
    observe()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  })

  watch(
    () => route.path,
    () => nextTick(() => {
      observe()
      measureHero()
    }),
  )

  onBeforeUnmount(() => {
    disconnect()
    if (frame) cancelAnimationFrame(frame)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  return { activeId, pastHero }
}
