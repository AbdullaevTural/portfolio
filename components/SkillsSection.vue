<script setup lang="ts">
const { t } = useI18n()
const { skills } = useContent()
const root = useReveal()
</script>

<template>
  <section id="skills" ref="root" class="reveal section-snap border-t border-white/[0.08] py-24 lg:py-32">
    <div class="section-shell">
      <h2 class="section-title reveal-item">{{ t('skills.title') }}</h2>
      <p class="section-lead reveal-item">
        {{ t('skills.lead') }}
      </p>
      <div class="reveal-item reveal-item--rule mt-10 h-px w-24 bg-gradient-to-r from-copper/45 to-transparent" aria-hidden="true" />

      <div class="mt-14 grid gap-10 md:grid-cols-2">
        <article
          v-for="group in skills"
          :key="group.title"
          class="reveal-item border-t border-white/[0.08] pt-6"
        >
          <h3 class="font-display text-2xl font-medium tracking-[-0.02em] text-parchment">
            {{ group.title }}
          </h3>
          <p v-if="group.note" class="mt-2 text-sm font-light text-parchment-muted">
            {{ group.note }}
          </p>
          <ul class="mt-5 flex flex-wrap gap-2">
            <li
              v-for="item in group.items"
              :key="item"
              class="tag-chip"
            >
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
