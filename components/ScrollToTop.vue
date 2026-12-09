<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
const reduced = useReducedMotion()

const visible = ref(false)
let threshold = Number.POSITIVE_INFINITY

const updateThreshold = () => {
  const sections = document.querySelectorAll('main section')
  if (sections.length < 2) {
    threshold = Number.POSITIVE_INFINITY
    return
  }

  const second = sections[1] as HTMLElement
  const rect = second.getBoundingClientRect()
  threshold = rect.bottom + window.scrollY
}

const updateVisibility = () => {
  visible.value = window.scrollY >= threshold
}

const refresh = () => {
  updateThreshold()
  updateVisibility()
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: reduced.value ? 'auto' : 'smooth',
  })
}

const motionEnterActive = computed(() =>
  reduced.value ? '' : 'transition duration-400 ease-editorial',
)
const motionLeaveActive = computed(() =>
  reduced.value ? '' : 'transition duration-300 ease-editorial',
)
const motionFrom = computed(() => (reduced.value ? '' : 'translate-y-2 opacity-0'))
const motionTo = computed(() => (reduced.value ? '' : 'translate-y-0 opacity-100'))

onMounted(() => {
  refresh()
  window.addEventListener('scroll', updateVisibility, { passive: true })
  window.addEventListener('resize', refresh, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateVisibility)
  window.removeEventListener('resize', refresh)
})

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    refresh()
  },
)
</script>

<template>
  <Transition
    :enter-active-class="motionEnterActive"
    :enter-from-class="motionFrom"
    :enter-to-class="motionTo"
    :leave-active-class="motionLeaveActive"
    :leave-from-class="motionTo"
    :leave-to-class="motionFrom"
  >
    <button
      v-if="visible"
      type="button"
      class="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-copper/40 bg-[rgba(17,17,20,0.82)] text-copper backdrop-blur-md transition-[color,background-color,border-color,box-shadow] duration-400 ease-editorial hover:border-copper hover:bg-copper hover:text-ink hover:shadow-[0_0_28px_rgba(201,168,106,0.18)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-3 focus-visible:outline-copper-glow sm:bottom-8 sm:right-8"
      :aria-label="t('nav.scrollTop')"
      @click="scrollToTop"
    >
      <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 3.5V12.5M8 3.5L4.5 7M8 3.5L11.5 7"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="square"
          stroke-linejoin="miter"
        />
      </svg>
    </button>
  </Transition>
</template>
