import { CatmullRomCurve3, Vector3 } from 'three'

/** Sections the ribbon travels through; the hero is intentionally excluded. */
export const LIGHTFORM_SECTION_IDS = [
  'work',
  'ai',
  'brands',
  'experience',
  'skills',
  'contact',
] as const

export type LightformSectionId = (typeof LIGHTFORM_SECTION_IDS)[number]

export const LIGHTFORM_CAMERA_Z = 5
export const LIGHTFORM_CAMERA_FOV = 48

/** Half of the visible world height at z = 0 for the lightform camera. */
export const LIGHTFORM_HALF_HEIGHT =
  LIGHTFORM_CAMERA_Z * Math.tan(((LIGHTFORM_CAMERA_FOV / 2) * Math.PI) / 180)

export type LightformPathResult = {
  curve: CatmullRomCurve3
  /** World units the group moves per one viewport of scroll. */
  scrollScale: number
}

type Viewport = { width: number; height: number; scrollY: number }

/** Point in page space: x in NDC (−1..1), docY in document pixels. */
type Waypoint = { x: number; docY: number }

/**
 * One continuous path in page space: starts at the top-right of the first
 * section below the hero, runs down the outer gutters and changes sides at
 * section seams with a wave. All points lie on z = 0 so the ribbon scrolls
 * exactly with the document (no perspective parallax).
 */
export function buildLightformPath(
  sectionEls: Partial<Record<LightformSectionId, HTMLElement | null>>,
  gutterX: number,
): LightformPathResult {
  const viewport: Viewport = {
    width: window.innerWidth,
    height: window.innerHeight,
    scrollY: window.scrollY,
  }

  const points = collectWaypoints(sectionEls, gutterX, viewport).map((wp) => toWorld(wp, viewport))

  return {
    curve: new CatmullRomCurve3(points, false, 'centripetal'),
    scrollScale: LIGHTFORM_HALF_HEIGHT * 2,
  }
}

function toWorld(wp: Waypoint, viewport: Viewport): Vector3 {
  const aspect = viewport.width / Math.max(viewport.height, 1)
  const worldY = LIGHTFORM_HALF_HEIGHT * (1 - (2 * wp.docY) / viewport.height)
  return new Vector3(wp.x * LIGHTFORM_HALF_HEIGHT * aspect, worldY, 0)
}

function sectionBounds(el: HTMLElement, scrollY: number) {
  const rect = el.getBoundingClientRect()
  return { top: rect.top + scrollY, bottom: rect.bottom + scrollY }
}

function collectWaypoints(
  sectionEls: Partial<Record<LightformSectionId, HTMLElement | null>>,
  gutterX: number,
  viewport: Viewport,
): Waypoint[] {
  const sections = LIGHTFORM_SECTION_IDS
    .map((id) => sectionEls[id])
    .filter((el): el is HTMLElement => Boolean(el))
    .map((el) => sectionBounds(el, viewport.scrollY))

  const first = sections[0]
  if (!first || sections.length < 2) return fallbackWaypoints(gutterX, viewport)

  const vh = viewport.height
  const waveAmp = Math.min(56, vh * 0.06)
  const approach = vh * 0.18
  const points: Waypoint[] = []

  let side = 1
  let cursorY = first.top
  points.push({ x: side * gutterX, docY: cursorY })

  for (let i = 1; i < sections.length; i += 1) {
    const seam = sections[i]!.top
    pushVerticalRun(points, side, gutterX, cursorY, seam - approach, vh)
    pushWavyCrossing(points, side, gutterX, seam, approach, waveAmp)
    side = -side
    cursorY = seam + approach
  }

  const last = sections[sections.length - 1]!
  pushVerticalRun(points, side, gutterX, cursorY, last.bottom, vh)

  return points
}

function pushVerticalRun(
  points: Waypoint[],
  side: number,
  gutterX: number,
  fromY: number,
  toY: number,
  vh: number,
) {
  const span = toY - fromY
  if (span <= 0) return
  const steps = Math.max(1, Math.round(span / (vh * 0.45)))
  for (let s = 1; s <= steps; s += 1) {
    const t = s / steps
    points.push({
      x: side * (gutterX - Math.sin(t * Math.PI) * 0.05),
      docY: fromY + span * t,
    })
  }
}

/** Side change around a section seam: x eases across while y waves. */
function pushWavyCrossing(
  points: Waypoint[],
  side: number,
  gutterX: number,
  seam: number,
  approach: number,
  waveAmp: number,
) {
  const samples = 14
  for (let s = 0; s <= samples; s += 1) {
    const t = s / samples
    const eased = t * t * (3 - 2 * t)
    const descent = -approach + approach * 2 * t
    const wave = Math.sin(t * Math.PI * 3) * waveAmp * Math.sin(t * Math.PI)
    points.push({
      x: side * gutterX * (1 - 2 * eased),
      docY: seam + descent * 0.55 + wave,
    })
  }
}

function fallbackWaypoints(gutterX: number, viewport: Viewport): Waypoint[] {
  const vh = viewport.height
  return [
    { x: gutterX, docY: vh * 1.1 },
    { x: gutterX, docY: vh * 1.5 },
    { x: -gutterX, docY: vh * 2.0 },
    { x: -gutterX, docY: vh * 2.6 },
  ]
}