<script setup lang="ts">
const { t } = useI18n()
const { site } = useContent()
const root = useReveal({ rootMargin: '0px', threshold: 0.01 })
const reduced = useReducedMotion()

const gridHost = ref<HTMLElement | null>(null)
const gridSvg = ref<SVGSVGElement | null>(null)
const cellSize = ref(48)

const mouse = { x: 0, y: 0 }
const current = { x: 0, y: 0 }
let frameId: number | null = null
let inView = true
let visibilityObserver: IntersectionObserver | null = null
/** Below this offset delta (px) the grid is considered settled and the loop sleeps. */
const SETTLE_EPSILON = 0.05

const parallaxEnabled = () =>
  !reduced.value
  && typeof window !== 'undefined'
  && window.matchMedia('(pointer: fine)').matches
  && window.innerWidth >= 1024

const updateCellSize = () => {
  if (typeof window === 'undefined') return
  cellSize.value = Math.round(Math.min(64, Math.max(36, window.innerWidth * 0.028)))
}

const onPointerMove = (event: PointerEvent) => {
  if (!parallaxEnabled() || !gridHost.value) return
  const rect = gridHost.value.getBoundingClientRect()
  const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
  const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
  mouse.x = Math.max(-1, Math.min(1, nx)) * 16
  mouse.y = Math.max(-1, Math.min(1, ny)) * 16
  wake()
}

const tick = () => {
  const targetX = parallaxEnabled() ? mouse.x : 0
  const targetY = parallaxEnabled() ? mouse.y : 0
  current.x += (targetX - current.x) * 0.06
  current.y += (targetY - current.y) * 0.06
  if (gridSvg.value) {
    gridSvg.value.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
  }
  const settled = Math.abs(targetX - current.x) < SETTLE_EPSILON && Math.abs(targetY - current.y) < SETTLE_EPSILON
  frameId = settled ? null : window.requestAnimationFrame(tick)
}

function wake() {
  if (frameId !== null || !inView) return
  frameId = window.requestAnimationFrame(tick)
}

function sleep() {
  if (frameId !== null) window.cancelAnimationFrame(frameId)
  frameId = null
}

const onResize = () => {
  updateCellSize()
  wake()
}

onMounted(() => {
  updateCellSize()
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  if (typeof IntersectionObserver !== 'undefined' && gridHost.value) {
    visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting)
      if (inView) wake()
      else sleep()
    })
    visibilityObserver.observe(gridHost.value)
  }
  wake()
})

onBeforeUnmount(() => {
  sleep()
  visibilityObserver?.disconnect()
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <section
    id="hero"
    ref="root"
    class="reveal section-snap relative isolate min-h-[calc(100dvh-4rem)] overflow-hidden"
  >
    <VideoRevealBackground
      base-src="/hero/base.mp4"
      reveal-src="/hero/reveal.mp4"
      base-poster="/hero/base.jpg"
      reveal-poster="/hero/reveal.jpg"
    />

    <!-- Soft scrim for typography contrast -->
    <div class="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <div
        class="absolute inset-0 hidden md:block"
        style="background: linear-gradient(90deg, rgba(8,8,10,0.92) 0%, rgba(8,8,10,0.72) 34%, rgba(8,8,10,0.28) 58%, transparent 78%)"
      />
      <div
        class="absolute inset-0 md:hidden"
        style="background: linear-gradient(0deg, #08080A 0%, rgba(8,8,10,0.9) 38%, rgba(8,8,10,0.45) 68%, transparent 100%)"
      />
      <div class="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink via-ink/75 to-transparent" />
    </div>

    <!-- Technical SVG grid (parallax on desktop) -->
    <div
      ref="gridHost"
      class="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      aria-hidden="true"
    >
      <svg
        ref="gridSvg"
        class="absolute -inset-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)]"
        xmlns="http://www.w3.org/2000/svg"
        style="opacity: 0.1; transform: translate3d(0px, 0px, 0); will-change: transform"
      >
        <defs>
          <pattern
            id="hero-tech-grid"
            :width="cellSize"
            :height="cellSize"
            patternUnits="userSpaceOnUse"
          >
            <path
              :d="`M ${cellSize} 0 L 0 0 0 ${cellSize}`"
              fill="none"
              stroke="#64748b"
              stroke-width="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-tech-grid)" />
      </svg>
    </div>

    <!-- Thin architectural corner brackets -->
    <div class="pointer-events-none absolute inset-0 z-[3]" aria-hidden="true">
      <svg class="absolute left-4 top-4 h-10 w-10 text-copper/50 sm:left-6 sm:top-6 sm:h-12 sm:w-12 lg:left-10 lg:top-10" viewBox="0 0 48 48" fill="none">
        <path d="M2 18V2H18" stroke="currentColor" stroke-width="0.8" />
      </svg>
      <svg class="absolute right-4 top-4 h-10 w-10 text-copper/50 sm:right-6 sm:top-6 sm:h-12 sm:w-12 lg:right-10 lg:top-10" viewBox="0 0 48 48" fill="none">
        <path d="M30 2H46V18" stroke="currentColor" stroke-width="0.8" />
      </svg>
      <svg class="absolute bottom-4 left-4 h-10 w-10 text-copper/50 sm:bottom-6 sm:left-6 sm:h-12 sm:w-12 lg:bottom-10 lg:left-10" viewBox="0 0 48 48" fill="none">
        <path d="M2 30V46H18" stroke="currentColor" stroke-width="0.8" />
      </svg>
      <svg class="absolute bottom-4 right-4 h-10 w-10 text-copper/40 sm:bottom-6 sm:right-6 sm:h-12 sm:w-12 lg:bottom-10 lg:right-10" viewBox="0 0 48 48" fill="none">
        <path d="M30 46H46V30" stroke="currentColor" stroke-width="0.8" />
      </svg>
    </div>

    <div class="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-[90rem] flex-col justify-center px-5 py-16 sm:px-8 lg:py-24">
      <div class="reveal-item mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-copper/70 sm:text-xs" aria-hidden="true">
        <span class="inline-block h-px w-8 bg-copper/50" />
        <span class="h-1 w-1 rounded-full bg-copper/70" />
      </div>

      <p class="reveal-item font-display text-6xl font-medium leading-[0.92] tracking-[-0.03em] text-parchment sm:text-7xl lg:text-[7.5rem] lg:leading-[0.9]">
        {{ site.greeting }}
      </p>
      <h1 class="reveal-item mt-6 max-w-3xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-copper sm:text-4xl lg:text-[2.75rem]">
        <TypewriterText :text="site.headline" :delay="500" :restart-delay="1000" />
      </h1>
      <p class="section-lead reveal-item mt-6 max-w-xl font-light">
        {{ site.summary }}
      </p>
      <div class="reveal-item mt-10 flex flex-wrap gap-3">
        <a href="#work" class="btn-primary">{{ t('hero.ctaWork') }}</a>
        <a href="#contact" class="btn-ghost">{{ t('hero.ctaContact') }}</a>
      </div>
      <div class="reveal-item reveal-item--rule mt-10 h-px w-16 bg-gradient-to-r from-copper/50 to-transparent" aria-hidden="true" />
      <p class="reveal-item mt-8 max-w-xl text-sm font-light leading-relaxed text-parchment-muted">
        {{ site.focus }}
      </p>
      <p class="reveal-item mt-6 font-mono text-xs uppercase tracking-[0.2em] text-parchment-soft">
        {{ site.role }} · {{ site.company }}
      </p>
      <p class="reveal-item mt-3 font-mono text-xs uppercase tracking-[0.18em] text-parchment-soft">
        {{ site.hr.workFormats.join(' · ') }} · Telegram {{ site.telegram }}
      </p>
    </div>
  </section>
</template>
