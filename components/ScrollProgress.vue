<script setup lang="ts">
const progress = ref(0)
const reduced = useReducedMotion()

const update = () => {
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<template>
  <div
    class="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] overflow-hidden"
    role="presentation"
    aria-hidden="true"
  >
    <div
      class="h-full origin-left bg-gradient-to-r from-copper via-copper-glow to-copper"
      :class="reduced ? '' : 'transition-transform duration-150 ease-out'"
      :style="{ transform: `scaleX(${progress})` }"
    />
  </div>
</template>
