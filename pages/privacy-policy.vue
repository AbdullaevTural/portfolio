<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { site } = useContent()

useSiteSeo({
  title: t('seo.privacyTitle', { name: site.value.name }),
  description: t('seo.privacyDescription'),
  path: '/privacy-policy',
})
</script>

<template>
  <main class="section-shell py-16 sm:py-24">
    <NuxtLink
      :to="`${localePath('/')}#contact`"
      class="font-mono text-xs uppercase tracking-[0.2em] text-parchment-soft hover:text-copper"
    >
      {{ t('privacy.back') }}
    </NuxtLink>
    <h1 class="mt-8 font-display text-4xl font-medium tracking-[-0.02em] text-parchment sm:text-5xl">
      {{ t('privacy.title') }}
    </h1>
    <div class="mt-8 max-w-measure space-y-4 font-light leading-relaxed text-parchment-muted">
      <p>{{ t('privacy.p1') }}</p>
      <p>{{ t('privacy.p2') }}</p>
      <p>{{ t('privacy.p3') }}</p>
      <p>{{ t('privacy.p4') }}</p>
      <p>{{ t('privacy.p5') }}</p>
      <p>{{ t('privacy.p6') }}</p>
    </div>
  </main>
</template>
