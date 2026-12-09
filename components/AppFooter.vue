<script setup lang="ts">
const { t } = useI18n()
const { site } = useContent()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative z-10 border-t border-white/[0.08] bg-ink py-12">
    <div class="section-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <p class="text-sm font-light text-parchment-muted">
        {{ t('footer.rights', { year, psevdo: site.psevdo }) }}
      </p>
      <div class="flex flex-wrap gap-5 text-sm">
        <a
          v-for="social in site.socials"
          :key="social.href"
          :href="social.href"
          target="_blank"
          rel="noopener noreferrer"
          class="font-mono text-xs uppercase tracking-[0.2em] text-parchment-soft hover:text-copper"
        >
          {{ social.label }}
        </a>
      </div>
    </div>
  </footer>
</template>
