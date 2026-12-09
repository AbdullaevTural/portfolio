export function useReducedMotion() {
  const reduced = ref(false)

  onMounted(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      reduced.value = media.matches
    }
    sync()
    media.addEventListener('change', sync)
    onBeforeUnmount(() => media.removeEventListener('change', sync))
  })

  return reduced
}
