<script setup lang="ts">
import {
  buildLightformPath,
  LIGHTFORM_CAMERA_FOV,
  LIGHTFORM_CAMERA_Z,
  LIGHTFORM_SECTION_IDS,
  type LightformPathResult,
  type LightformSectionId,
} from '~/utils/lightformPath'

const reduced = useReducedMotion()
const { canRenderScene, isLightDevice } = useWebGlSupport()

const enabled = ref(false)
const path = shallowRef<LightformPathResult | null>(null)
const viewH = ref(900)
const isMobile = ref(false)
const sparksEnabled = ref(true)
const visibleFrom = ref(0)
const visibleTo = ref(Number.POSITIVE_INFINITY)

let rebuildTimer: ReturnType<typeof setTimeout> | null = null
let listenersAttached = false
let layoutObserver: ResizeObserver | null = null

const curve = computed(() => path.value?.curve ?? null)
const scrollScale = computed(() => path.value?.scrollScale ?? 2)

const tubularSegments = computed(() => (isMobile.value ? 320 : 720))
const radialSegments = computed(() => (isMobile.value ? 3 : 4))
const ribbonRadius = computed(() => (isMobile.value ? 0.0016 : 0.0015))
const sparkCount = computed(() => (isMobile.value ? 40 : 140))
const ribbonIntensity = computed(() => (isMobile.value ? 0.95 : 1))
const glyphDensity = computed(() => {
  if (isLightDevice.value) return 1.2
  return isMobile.value ? 1.6 : 2.4
})
const pixelRatio = computed(() => {
  const device = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1
  return Math.min(device, isMobile.value ? 1 : 1.5)
})

function querySections(): Partial<Record<LightformSectionId, HTMLElement | null>> {
  const map: Partial<Record<LightformSectionId, HTMLElement | null>> = {}
  for (const id of LIGHTFORM_SECTION_IDS) {
    map[id] = document.getElementById(id)
  }
  return map
}

/** Outer gutter centre in NDC (−1..1), derived from the real content column. */
function measureGutterX(): number {
  const width = window.innerWidth
  const shell = document.querySelector<HTMLElement>('#work .section-shell')
  const shellHalf = shell ? shell.getBoundingClientRect().width / 2 : width * 0.3
  const half = width / 2
  const gutter = half - shellHalf
  if (gutter < 56) return 0.975
  return Math.min(0.96, (shellHalf + gutter * 0.5) / half)
}

function measureVisibleSpan(sections: Partial<Record<LightformSectionId, HTMLElement | null>>) {
  const first = sections[LIGHTFORM_SECTION_IDS[0]]
  const last = sections[LIGHTFORM_SECTION_IDS[LIGHTFORM_SECTION_IDS.length - 1]]
  if (!first || !last) return { from: 0, to: Number.POSITIVE_INFINITY }
  return {
    from: first.getBoundingClientRect().top + window.scrollY,
    to: last.getBoundingClientRect().bottom + window.scrollY,
  }
}

function rebuildPath() {
  if (typeof window === 'undefined' || !enabled.value) return
  viewH.value = window.innerHeight
  isMobile.value = window.innerWidth < 768
  sparksEnabled.value = !isMobile.value && !isLightDevice.value
  const sections = querySections()
  const span = measureVisibleSpan(sections)
  visibleFrom.value = span.from
  visibleTo.value = span.to
  path.value = buildLightformPath(sections, measureGutterX())
}

function scheduleRebuild() {
  if (rebuildTimer) clearTimeout(rebuildTimer)
  rebuildTimer = setTimeout(rebuildPath, 150)
}

function attachListeners() {
  if (listenersAttached) return
  window.addEventListener('resize', scheduleRebuild, { passive: true })
  if (typeof ResizeObserver !== 'undefined') {
    layoutObserver = new ResizeObserver(scheduleRebuild)
    layoutObserver.observe(document.body)
  }
  listenersAttached = true
}

function detachListeners() {
  if (!listenersAttached) return
  window.removeEventListener('resize', scheduleRebuild)
  layoutObserver?.disconnect()
  layoutObserver = null
  listenersAttached = false
}

function activate() {
  enabled.value = true
  rebuildPath()
  attachListeners()
}

function deactivate() {
  // Keep the last path: the Tres child would otherwise receive a null curve before it unmounts
  enabled.value = false
  detachListeners()
}

onMounted(() => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (!reduced.value && canRenderScene.value) activate()
    })
  })
})

watch([reduced, canRenderScene], ([isReduced, can]) => {
  const next = !isReduced && can
  if (next && !enabled.value) activate()
  else if (!next && enabled.value) deactivate()
})

onBeforeUnmount(() => {
  if (rebuildTimer) clearTimeout(rebuildTimer)
  deactivate()
})
</script>

<template>
  <div
    v-if="enabled && curve"
    class="pointer-events-none fixed inset-0 z-[15] overflow-hidden mix-blend-screen"
    aria-hidden="true"
  >
    <TresCanvas
      clear-color="#00000000"
      :alpha="true"
      :antialias="!isMobile"
      :dpr="pixelRatio"
      render-mode="always"
      window-size
      class="site-scene-canvas !pointer-events-none"
    >
      <TresPerspectiveCamera
        :position="[0, 0, LIGHTFORM_CAMERA_Z]"
        :fov="LIGHTFORM_CAMERA_FOV"
        :near="0.1"
        :far="50"
      />
      <LightformWorld
        :curve="curve"
        :view-h="viewH"
        :scroll-scale="scrollScale"
        :tubular-segments="tubularSegments"
        :radial-segments="radialSegments"
        :radius="ribbonRadius"
        :intensity="ribbonIntensity"
        :spark-count="sparkCount"
        :sparks-enabled="sparksEnabled"
        :glyph-density="glyphDensity"
        :pixel-ratio="pixelRatio"
        :visible-from="visibleFrom"
        :visible-to="visibleTo"
      />
    </TresCanvas>
  </div>
</template>
