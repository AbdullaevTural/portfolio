/**
 * Detect WebGL availability and light-device heuristics for atmospheric scenes.
 */
export function useWebGlSupport() {
  const supported = ref(false)
  const isLightDevice = ref(false)

  onMounted(() => {
    if (typeof window === 'undefined') return

    supported.value = probeWebGl()
    isLightDevice.value = detectLightDevice()
  })

  return {
    supported,
    isLightDevice,
    /** Ready when WebGL works and device is not flagged as light. */
    canRenderScene: computed(() => supported.value && !isLightDevice.value),
  }
}

function probeWebGl(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false })
      || canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false })
    if (!gl) return false
    const lose = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')
    lose?.loseContext()
    return true
  } catch {
    return false
  }
}

function detectLightDevice(): boolean {
  const nav = navigator as Navigator & {
    deviceMemory?: number
    connection?: { saveData?: boolean; effectiveType?: string }
  }

  if (nav.connection?.saveData) return true

  const cores = nav.hardwareConcurrency ?? 8
  const memory = nav.deviceMemory ?? 8
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const narrow = window.innerWidth < 768

  // Low-end phones: few cores + little RAM, or Save-Data already handled.
  if (cores <= 4 && memory <= 4 && (coarse || narrow)) return true
  if (memory > 0 && memory <= 2) return true

  return false
}
