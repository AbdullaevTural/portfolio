<script setup lang="ts">
const props = defineProps<{
  baseSrc: string
  revealSrc: string
  basePoster: string
  revealPoster: string
}>()

const root = ref<HTMLElement | null>(null)
const baseVideo = ref<HTMLVideoElement | null>(null)
const revealVideo = ref<HTMLVideoElement | null>(null)
const interactive = ref(false)
const inView = ref(true)
const failed = ref(false)

const sync = useVideoSync(baseVideo, revealVideo)
const showVideos = computed(() => interactive.value && !failed.value)
const playing = computed(() => showVideos.value && inView.value)

let frameId: number | null = null
let width = 0
let height = 0
let visibilityObserver: IntersectionObserver | null = null
/** Below this distance (px) the spotlight is considered settled and the loop sleeps. */
const SETTLE_EPSILON = 0.25

const mouse = { x: 0, y: 0 }
const current = { x: 0, y: 0 }
let hasPointer = false

const reduced = useReducedMotion()

const spotlightRadius = () =>
  Math.round(Math.min(420, Math.max(160, window.innerWidth * 0.16)))

const canInteract = () =>
  !reduced.value
  && window.matchMedia('(pointer: fine)').matches
  && window.innerWidth >= 1024

const resize = () => {
  if (!root.value) return
  const rect = root.value.getBoundingClientRect()
  width = Math.max(1, Math.round(rect.width))
  height = Math.max(1, Math.round(rect.height))
  if (!hasPointer) {
    mouse.x = width * 0.68
    mouse.y = height * 0.48
    current.x = mouse.x
    current.y = mouse.y
  }
}

const paintMask = () => {
  const el = revealVideo.value
  if (!el) return
  const r = spotlightRadius()
  const mask = `radial-gradient(circle ${r}px at ${current.x.toFixed(1)}px ${current.y.toFixed(1)}px, `
    + 'rgba(255,255,255,1) 0%, rgba(255,255,255,1) 40%, rgba(255,255,255,0.75) 60%, '
    + 'rgba(255,255,255,0.4) 75%, rgba(255,255,255,0.12) 88%, rgba(255,255,255,0) 100%)'
  el.style.maskImage = mask
  el.style.webkitMaskImage = mask
}

const tick = () => {
  current.x += (mouse.x - current.x) * 0.1
  current.y += (mouse.y - current.y) * 0.1
  paintMask()
  const settled = Math.abs(mouse.x - current.x) < SETTLE_EPSILON && Math.abs(mouse.y - current.y) < SETTLE_EPSILON
  frameId = settled ? null : window.requestAnimationFrame(tick)
}

const wake = () => {
  if (frameId !== null || !inView.value || !showVideos.value) return
  frameId = window.requestAnimationFrame(tick)
}

const sleep = () => {
  if (frameId !== null) window.cancelAnimationFrame(frameId)
  frameId = null
}

const onPointerMove = (event: PointerEvent) => {
  if (!showVideos.value || !root.value || !inView.value) return
  const rect = root.value.getBoundingClientRect()
  mouse.x = event.clientX - rect.left
  mouse.y = event.clientY - rect.top
  hasPointer = true
  wake()
}

const onPointerLeave = () => {
  hasPointer = false
}

const syncMode = () => {
  interactive.value = canInteract()
  resize()
  paintMask()
}

const onVideoError = (event: Event) => {
  const src = (event.target as HTMLVideoElement | null)?.currentSrc
  console.warn('[VideoRevealBackground] video failed to load, falling back to poster', src)
  failed.value = true
}

watch(playing, (on) => {
  if (on) {
    paintMask()
    sync.start()
  } else {
    sync.stop()
  }
}, { flush: 'post' })

watch(revealVideo, paintMask, { flush: 'post' })
watch(reduced, syncMode)

onMounted(() => {
  syncMode()

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerleave', onPointerLeave)
  window.addEventListener('resize', syncMode, { passive: true })

  if (typeof IntersectionObserver !== 'undefined' && root.value) {
    visibilityObserver = new IntersectionObserver(([entry]) => {
      inView.value = Boolean(entry?.isIntersecting)
      if (inView.value) wake()
      else sleep()
    })
    visibilityObserver.observe(root.value)
  }
})

onBeforeUnmount(() => {
  sleep()
  sync.stop()
  visibilityObserver?.disconnect()
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerleave', onPointerLeave)
  window.removeEventListener('resize', syncMode)
})
</script>

<template>
  <div
    ref="root"
    class="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    <img
      :src="props.basePoster"
      alt=""
      class="hero-media"
      width="1920"
      height="1080"
      decoding="async"
      fetchpriority="high"
    >
    <template v-if="showVideos">
      <video
        ref="baseVideo"
        :src="props.baseSrc"
        :poster="props.basePoster"
        class="hero-media"
        muted
        loop
        playsinline
        disablepictureinpicture
        preload="auto"
        @error="onVideoError"
      />
      <video
        ref="revealVideo"
        :src="props.revealSrc"
        :poster="props.revealPoster"
        class="hero-media"
        muted
        loop
        playsinline
        disablepictureinpicture
        preload="auto"
        @error="onVideoError"
      />
    </template>
  </div>
</template>

<style scoped>
.hero-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 72% center;
}

@media (min-width: 768px) {
  .hero-media {
    object-position: 68% center;
  }
}
</style>
