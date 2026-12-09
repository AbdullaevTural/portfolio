import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DataTexture,
  FloatType,
  LinearFilter,
  NearestFilter,
  RGBAFormat,
  Vector3,
  type CatmullRomCurve3,
} from 'three'

/** 8×8 atlas: binary, syntax symbols, hex digits and a few letters. Exactly 64 glyphs. */
export const GLYPH_CHARS = '01{}[]()<>/;=+*:.&|!?#$_%^~23456789ABCDEFxnfctrsoleaiuvpdgkmwyzb'
export const GLYPH_GRID = 8

const ATLAS_CELL = 64
const ATLAS_FONT = '600 50px "JetBrains Mono", ui-monospace, monospace'

/** Short code fragments carried along the path as words. Characters must exist in GLYPH_CHARS. */
const CODE_FRAGMENTS = [
  'fn()',
  '=>',
  '{ }',
  '</>',
  '0x1F',
  '&&',
  '[0]',
  'let',
  'const',
  '01101',
  '!=',
  'if()',
  'i++',
  '#C9A',
  'a?b:c',
  '$_',
]

/** 0 stream of glyphs, 1 code word, 2 lone glyph. */
export const GLYPH_MODE = { stream: 0, fragment: 1, single: 2 } as const

const GLYPH_INDEX = new Map([...GLYPH_CHARS].map((ch, i) => [ch, i]))

/** Path textures are laid out in rows of this width (WebGL2 guarantees ≥ 2048). */
export const PATH_TEXTURE_WIDTH = 2048
const PATH_SAMPLES_PER_UNIT = 80
const MAX_PATH_SAMPLES = PATH_TEXTURE_WIDTH * 8

function drawAtlas(ctx: CanvasRenderingContext2D) {
  const size = ATLAS_CELL * GLYPH_GRID
  ctx.clearRect(0, 0, size, size)
  ctx.font = ATLAS_FONT
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#ffffff'
  ctx.shadowColor = 'rgba(255,255,255,0.5)'
  ctx.shadowBlur = 5
  for (let i = 0; i < GLYPH_CHARS.length; i += 1) {
    const cx = (i % GLYPH_GRID) * ATLAS_CELL + ATLAS_CELL / 2
    const cy = Math.floor(i / GLYPH_GRID) * ATLAS_CELL + ATLAS_CELL / 2 + 2
    ctx.fillText(GLYPH_CHARS[i]!, cx, cy)
  }
}

/** White glyphs on transparent background; tinted gold in the shader. Redraws once the web font loads. */
export function createGlyphAtlas(): CanvasTexture | null {
  if (typeof document === 'undefined') return null
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = ATLAS_CELL * GLYPH_GRID
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  drawAtlas(ctx)
  const texture = new CanvasTexture(canvas)
  texture.minFilter = LinearFilter
  texture.magFilter = LinearFilter
  texture.generateMipmaps = false

  document.fonts?.load(ATLAS_FONT).then(
    () => {
      drawAtlas(ctx)
      texture.needsUpdate = true
    },
    () => {},
  )
  return texture
}

export type PathTextures = { position: DataTexture; tangent: DataTexture; count: number }

/**
 * Arc-length uniform samples of the spline (getPointAt / getTangentAt) packed
 * into float textures, so the vertex shader can place every glyph exactly on
 * the curve for any parameter u without per-frame CPU work.
 */
export function bakePathTextures(curve: CatmullRomCurve3): PathTextures {
  const count = Math.min(MAX_PATH_SAMPLES, Math.max(1024, Math.round(curve.getLength() * PATH_SAMPLES_PER_UNIT)))
  const rows = Math.ceil(count / PATH_TEXTURE_WIDTH)
  const size = PATH_TEXTURE_WIDTH * rows * 4
  const pos = new Float32Array(size)
  const tan = new Float32Array(size)
  const point = new Vector3()
  const dir = new Vector3()

  for (let i = 0; i < count; i += 1) {
    const u = i / (count - 1)
    curve.getPointAt(u, point)
    curve.getTangentAt(u, dir).normalize()
    pos.set([point.x, point.y, point.z, 1], i * 4)
    tan.set([dir.x, dir.y, dir.z, 0], i * 4)
  }

  const make = (data: Float32Array) => {
    const texture = new DataTexture(data, PATH_TEXTURE_WIDTH, rows, RGBAFormat, FloatType)
    texture.minFilter = texture.magFilter = NearestFilter
    texture.generateMipmaps = false
    texture.needsUpdate = true
    return texture
  }

  return { position: make(pos), tangent: make(tan), count }
}

type Rng = () => number

function mulberry32(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type GlyphGroup = { mode: number; glyphs: number[] }

function pickGroup(rng: Rng): GlyphGroup {
  const roll = rng()
  if (roll < 0.2) {
    const word = CODE_FRAGMENTS[Math.floor(rng() * CODE_FRAGMENTS.length)]!
    const glyphs = [...word].map((ch) => (ch === ' ' ? -1 : (GLYPH_INDEX.get(ch) ?? 0)))
    return { mode: GLYPH_MODE.fragment, glyphs }
  }
  if (roll < 0.35) {
    return { mode: GLYPH_MODE.single, glyphs: [Math.floor(rng() * GLYPH_CHARS.length)] }
  }
  const length = 4 + Math.floor(rng() * 9)
  const binary = rng() < 0.45
  const glyphs = Array.from({ length }, () =>
    binary ? Math.floor(rng() * 2) : Math.floor(rng() * GLYPH_CHARS.length),
  )
  return { mode: GLYPH_MODE.stream, glyphs }
}

/**
 * Glyph groups travelling along the curve. Per glyph:
 * position = (u0 head parameter, distance behind the head, radial offset),
 * aTiming = (seed, speed in world units/s, fade cycle, phase),
 * aShape = (glyph, mode, css px size, depth offset).
 */
export function buildGlyphGeometry(
  curve: CatmullRomCurve3,
  groupsPerUnit: number,
  pxWorld: number,
  seed = 7,
): BufferGeometry {
  const rng = mulberry32(seed)
  const groupCount = Math.max(8, Math.round(curve.getLength() * groupsPerUnit))
  const groups = Array.from({ length: groupCount }, () => pickGroup(rng))
  const total = groups.reduce((sum, g) => sum + g.glyphs.filter((v) => v >= 0).length, 0)

  const base = new Float32Array(total * 3)
  const timing = new Float32Array(total * 4)
  const shape = new Float32Array(total * 4)

  let k = 0
  for (const group of groups) {
    const u0 = rng()
    const speed = 0.22 + rng() * 0.38
    const radial = (rng() - 0.5) * 0.05
    const cycle = 5 + rng() * 7
    const phase = rng()
    const groupSize = group.mode === GLYPH_MODE.fragment ? 15 + rng() * 2 : 13 + rng() * 4
    const tight = group.mode === GLYPH_MODE.fragment
    let behind = 0

    group.glyphs.forEach((glyph) => {
      const size = tight ? groupSize : groupSize * (0.85 + rng() * 0.3)
      const charW = size * pxWorld * 0.62
      if (glyph >= 0) {
        base.set([u0, behind, radial + (rng() - 0.5) * (tight ? 0.004 : 0.016)], k * 3)
        timing.set([rng(), speed, cycle, phase], k * 4)
        shape.set([glyph, group.mode, size, (rng() - 0.5) * 0.06], k * 4)
        k += 1
      }
      behind += tight ? charW : charW * (1.15 + rng() * 1.6)
    })
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(base, 3))
  geometry.setAttribute('aTiming', new BufferAttribute(timing, 4))
  geometry.setAttribute('aShape', new BufferAttribute(shape, 4))
  return geometry
}

/** Sparks share the path: position = (u0, radial offset, depth), aSeed drives speed and twinkle. */
export function buildSparkGeometry(count: number, seed = 3): BufferGeometry {
  const rng = mulberry32(seed)
  const base = new Float32Array(count * 3)
  const seeds = new Float32Array(count)
  for (let i = 0; i < count; i += 1) {
    base.set([rng(), (rng() - 0.5) * 0.12, (rng() - 0.5) * 0.08], i * 3)
    seeds[i] = rng()
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(base, 3))
  geometry.setAttribute('aSeed', new BufferAttribute(seeds, 1))
  return geometry
}
