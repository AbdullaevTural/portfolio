<script setup lang="ts">
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  Line,
  Mesh,
  Points,
  ShaderMaterial,
  TubeGeometry,
  type CanvasTexture,
  type CatmullRomCurve3,
  type Object3D,
  type Scene,
} from 'three'

import {
  bakePathTextures,
  buildGlyphGeometry,
  buildSparkGeometry,
  createGlyphAtlas,
  PATH_TEXTURE_WIDTH,
  type PathTextures,
} from '~/utils/lightformGlyphs'
import { LIGHTFORM_CAMERA_Z, LIGHTFORM_HALF_HEIGHT } from '~/utils/lightformPath'
import {
  glyphFragmentShader,
  glyphVertexShader,
  hairlineFragmentShader,
  hairlineVertexShader,
  ribbonFragmentShader,
  ribbonVertexShader,
  sparksFragmentShader,
  sparksVertexShader,
} from '~/utils/lightformShaders'

const props = withDefaults(
  defineProps<{
    curve: CatmullRomCurve3
    viewH: number
    scrollScale: number
    tubularSegments: number
    radialSegments: number
    radius: number
    intensity: number
    sparkCount: number
    sparksEnabled: boolean
    /** Glyph groups travelling per world unit of curve length. */
    glyphDensity?: number
    pixelRatio?: number
    /** Document-space span (px) covered by the path; outside it the render loop sleeps. */
    visibleFrom?: number
    visibleTo?: number
  }>(),
  { glyphDensity: 2.4, pixelRatio: 1, visibleFrom: 0, visibleTo: Number.POSITIVE_INFINITY },
)

const GOLD = '#C9A86A'
const DEEP_GOLD = '#8A7248'
const HIGHLIGHT = '#F0E0BC'
const MAX_DT = 0.1
const SEGMENTS_PER_UNIT = 22
const MAX_TUBULAR_SEGMENTS = 4000

const group = new Group()
group.name = 'lightform-root'

let objects: Object3D[] = []
const geometries: BufferGeometry[] = []
let pathTextures: PathTextures | null = null
let attached = false

const shared = {
  uGold: { value: new Color(GOLD) },
  uHighlight: { value: new Color(HIGHLIGHT) },
  uIntensity: { value: 1 },
  uTime: { value: 0 },
  uFlow: { value: 0 },
  uLength: { value: 1 },
  uPixelRatio: { value: 1 },
  uCamZ: { value: LIGHTFORM_CAMERA_Z },
}

const pathUniforms = {
  uPathPos: { value: null as PathTextures['position'] | null },
  uPathTan: { value: null as PathTextures['tangent'] | null },
  uPathCount: { value: 2 },
  uPathWidth: { value: PATH_TEXTURE_WIDTH },
}

const atlas: CanvasTexture | null = createGlyphAtlas()

function additive(options: ConstructorParameters<typeof ShaderMaterial>[0]) {
  return new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, ...options })
}

const coreMat = additive({
  uniforms: shared,
  vertexShader: ribbonVertexShader,
  fragmentShader: ribbonFragmentShader,
  side: DoubleSide,
})

const hairMat = additive({
  uniforms: shared,
  vertexShader: hairlineVertexShader,
  fragmentShader: hairlineFragmentShader,
})

const glyphMat = additive({
  uniforms: {
    ...shared,
    ...pathUniforms,
    uAtlas: { value: atlas },
    uDeep: { value: new Color(DEEP_GOLD) },
    uActivity: { value: 0 },
  },
  vertexShader: glyphVertexShader,
  fragmentShader: glyphFragmentShader,
})

const sparkMat = additive({
  uniforms: {
    ...shared,
    ...pathUniforms,
    uSize: { value: 1.8 },
    uColor: { value: new Color(GOLD) },
  },
  vertexShader: sparksVertexShader,
  fragmentShader: sparksFragmentShader,
})

function addObject<T extends Mesh | Points | Line>(object: T, order: number): T {
  object.frustumCulled = false
  object.renderOrder = order
  group.add(object)
  objects.push(object)
  return object
}

function track<T extends BufferGeometry>(geo: T): T {
  geometries.push(geo)
  return geo
}

function clearObjects() {
  objects.forEach((object) => group.remove(object))
  objects = []
  geometries.splice(0).forEach((geo) => geo.dispose())
  pathTextures?.position.dispose()
  pathTextures?.tangent.dispose()
  pathTextures = null
}

function buildHairline(curve: CatmullRomCurve3, segments: number): BufferGeometry {
  const geo = new BufferGeometry().setFromPoints(curve.getSpacedPoints(segments))
  const along = new Float32Array(segments + 1)
  for (let i = 0; i <= segments; i += 1) along[i] = i / segments
  geo.setAttribute('aAlong', new BufferAttribute(along, 1))
  return geo
}

function rebuildGeometry() {
  clearObjects()
  const { curve } = props
  if (!curve) return
  const length = curve.getLength()
  const pxWorld = (LIGHTFORM_HALF_HEIGHT * 2) / Math.max(props.viewH, 1)

  shared.uIntensity.value = props.intensity
  shared.uLength.value = length
  shared.uPixelRatio.value = props.pixelRatio

  pathTextures = bakePathTextures(curve)
  pathUniforms.uPathPos.value = pathTextures.position
  pathUniforms.uPathTan.value = pathTextures.tangent
  pathUniforms.uPathCount.value = pathTextures.count

  const segments = Math.min(MAX_TUBULAR_SEGMENTS, Math.max(props.tubularSegments, Math.round(length * SEGMENTS_PER_UNIT)))
  addObject(new Line(track(buildHairline(curve, segments)), hairMat), 0)
  addObject(new Mesh(track(new TubeGeometry(curve, segments, props.radius, props.radialSegments, false)), coreMat), 1)

  if (atlas && props.glyphDensity > 0) {
    addObject(new Points(track(buildGlyphGeometry(curve, props.glyphDensity, pxWorld)), glyphMat), 2)
  }

  if (props.sparksEnabled && props.sparkCount > 0) {
    addObject(new Points(track(buildSparkGeometry(props.sparkCount)), sparkMat), 3)
  }
}

const { scene } = useTres()

function getScene(): Scene | null {
  return (scene?.value as Scene | undefined) ?? null
}

function attach() {
  const s = getScene()
  if (!s || attached) return
  s.add(group)
  attached = true
}

function detach() {
  const s = getScene()
  if (!s || !attached) return
  s.remove(group)
  attached = false
}

watch(
  () => [
    props.curve,
    props.tubularSegments,
    props.radialSegments,
    props.radius,
    props.sparkCount,
    props.sparksEnabled,
    props.intensity,
    props.glyphDensity,
    props.pixelRatio,
    props.viewH,
  ],
  rebuildGeometry,
  { immediate: true },
)

onMounted(attach)

let lastTime = -1
let lastScrollY = -1
let activity = 0

/** Scroll speed gently accelerates the flow; it never resets or reverses it. */
function advanceFlow(dt: number, scrollY: number) {
  const dy = lastScrollY < 0 ? 0 : Math.abs(scrollY - lastScrollY)
  lastScrollY = scrollY
  const velocity = dt > 0 ? dy / Math.max(props.viewH, 1) / dt : 0
  const target = Math.min(1, velocity * 0.9)
  activity += (target - activity) * Math.min(1, dt * (target > activity ? 6 : 1.5))

  shared.uTime.value += dt
  shared.uFlow.value += dt * (1 + activity * 0.8)
  glyphMat.uniforms.uActivity!.value = activity
}

/** Margin (in viewports) so glyphs drifting slightly off the path never pop at the edges. */
const VIEW_MARGIN = 0.15
/** Frames rendered with the group hidden before sleeping, so the canvas is left clear. */
const HIDDEN_FRAMES_BEFORE_SLEEP = 2
let hiddenFrames = 0

function pathInView(scrollY: number): boolean {
  const margin = props.viewH * VIEW_MARGIN
  return scrollY + props.viewH + margin > props.visibleFrom && scrollY - margin < props.visibleTo
}

const { onBeforeRender, start: startLoop, stop: stopLoop, isActive } = useLoop()

function wakeIfNeeded() {
  if (isActive.value || !pathInView(window.scrollY)) return
  hiddenFrames = 0
  lastTime = -1
  lastScrollY = -1
  startLoop()
}

onBeforeRender(() => {
  if (!attached) attach()
  const now = performance.now() / 1000
  const dt = lastTime < 0 ? 0 : Math.min(now - lastTime, MAX_DT)
  lastTime = now

  // Read scroll at render time so the filament moves 1:1 with the document
  const scrollY = window.scrollY
  const visible = pathInView(scrollY)
  group.visible = visible
  if (!visible) {
    hiddenFrames += 1
    if (hiddenFrames > HIDDEN_FRAMES_BEFORE_SLEEP) stopLoop()
    return
  }
  hiddenFrames = 0
  group.position.y = (scrollY / Math.max(props.viewH, 1)) * props.scrollScale
  advanceFlow(dt, scrollY)
})

onMounted(() => {
  window.addEventListener('scroll', wakeIfNeeded, { passive: true })
  window.addEventListener('resize', wakeIfNeeded, { passive: true })
})

watch(() => [props.visibleFrom, props.visibleTo, props.viewH], wakeIfNeeded)

onBeforeUnmount(() => {
  window.removeEventListener('scroll', wakeIfNeeded)
  window.removeEventListener('resize', wakeIfNeeded)
  detach()
  clearObjects()
  for (const mat of [coreMat, hairMat, glyphMat, sparkMat]) mat.dispose()
  atlas?.dispose()
})
</script>

<template>
  <TresGroup :visible="false" />
</template>
