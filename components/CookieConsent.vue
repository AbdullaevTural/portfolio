<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { choice, ready, load, accept, reject } = useCookieConsent()

onMounted(() => {
  load()
})

const visible = computed(() => ready.value && choice.value === null)
</script>

<template>
  <div
    v-if="visible"
    class="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.08] bg-[rgba(17,17,20,0.92)] px-4 py-4 backdrop-blur-md sm:px-6"
    role="dialog"
    aria-live="polite"
    :aria-label="t('cookies.title')"
  >
    <div class="section-shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p class="max-w-2xl text-sm text-parchment-muted leading-relaxed">
        {{ t('cookies.text') }}
        <NuxtLink
          :to="localePath('/privacy-policy')"
          class="text-copper underline-offset-2 hover:underline"
        >
          {{ t('cookies.privacy') }}
        </NuxtLink>
      </p>
      <div class="flex flex-wrap gap-3">
        <button type="button" class="btn-ghost" @click="reject">
          {{ t('cookies.reject') }}
        </button>
        <button type="button" class="btn-primary" @click="accept">
          {{ t('cookies.accept') }}
        </button>
      </div>
    </div>
  </div>
</template>
