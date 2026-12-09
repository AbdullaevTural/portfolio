<script setup lang="ts">
const { t } = useI18n()
const { site } = useContent()
const root = useReveal()
</script>

<template>
  <section id="ai" ref="root" class="reveal section-snap border-t border-white/[0.08] py-24 lg:py-32">
    <div class="section-shell">
      <h2 class="section-title reveal-item">{{ t('ai.title') }}</h2>
      <p class="section-lead reveal-item">
        {{ t('ai.lead') }}
      </p>
      <div class="reveal-item reveal-item--rule mt-8 h-px w-24 bg-gradient-to-r from-copper/45 to-transparent" aria-hidden="true" />

      <p class="reveal-item mt-8 max-w-measure font-light leading-relaxed text-parchment">
        {{ site.focus }}
      </p>

      <ul class="reveal-item mt-6 flex flex-wrap gap-2">
        <li
          v-for="role in site.targetRoles"
          :key="role"
          class="tag-chip border-copper/25 text-copper"
        >
          {{ role }}
        </li>
      </ul>

      <ol class="reveal-item mt-12 flex flex-wrap gap-2 border-t border-white/[0.08] pt-8">
        <li
          v-for="(step, index) in site.aiWorkflow"
          :key="step"
          class="flex items-center gap-2 text-sm font-light text-parchment-muted"
        >
          <span class="text-parchment">{{ step }}</span>
          <span v-if="index < site.aiWorkflow.length - 1" aria-hidden="true" class="text-parchment-soft">→</span>
        </li>
      </ol>

      <ul class="mt-12 grid gap-8 md:grid-cols-2">
        <li
          v-for="tool in site.aiTools"
          :key="tool.name"
          class="reveal-item border-t border-white/[0.08] pt-5"
        >
          <p class="font-display text-xl font-medium tracking-[-0.02em] text-parchment">{{ tool.name }}</p>
          <p class="mt-2 text-sm font-light leading-relaxed text-parchment-muted">{{ tool.use }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
