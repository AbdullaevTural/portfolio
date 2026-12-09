<script setup lang="ts">
const { t } = useI18n()
const { brands } = useContent()
const root = useReveal()
</script>

<template>
  <section id="brands" ref="root" class="reveal section-snap border-t border-white/[0.08] py-20 lg:py-28">
    <div class="section-shell">
      <h2 class="section-title reveal-item">{{ t('brands.title') }}</h2>
      <p class="section-lead reveal-item">
        {{ t('brands.lead') }}
      </p>

      <ul class="reveal-item mt-12 grid grid-cols-2 gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3 lg:grid-cols-5">
        <li
          v-for="brand in brands"
          :key="brand.domain"
          class="bg-ink-raised px-4 py-6 transition-colors duration-400 ease-editorial hover:bg-ink"
        >
          <a
            :href="brand.url"
            target="_blank"
            rel="noopener noreferrer"
            class="block"
            :title="brand.description"
          >
            <span class="block font-display text-xl font-medium tracking-[-0.02em] text-parchment transition-colors duration-400 ease-editorial hover:text-copper">
              {{ brand.name }}
            </span>
            <span class="mt-2 block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-parchment-soft">
              {{ brand.domain }}
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
