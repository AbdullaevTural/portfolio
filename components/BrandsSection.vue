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

      <ul class="reveal-item mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        <li
          v-for="brand in brands"
          :key="brand.domain"
          class="group relative overflow-hidden rounded-[2px] border border-white/[0.08] transition-colors duration-400 ease-editorial hover:border-copper/35 focus-within:border-copper/50"
        >
          <span
            class="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-copper transition-transform duration-500 ease-editorial group-hover:scale-x-100 group-focus-within:scale-x-100"
            aria-hidden="true"
          />
          <a
            :href="brand.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex h-full min-h-[7.25rem] flex-col justify-between px-4 py-5 sm:px-5 sm:py-6"
            :title="brand.description"
          >
            <span class="block font-display text-xl font-medium leading-tight tracking-[-0.02em] text-parchment transition-colors duration-400 ease-editorial group-hover:text-copper">
              {{ brand.name }}
            </span>
            <span class="mt-4 block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-parchment-soft">
              {{ brand.domain }}
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
