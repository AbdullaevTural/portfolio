<script setup lang="ts">
const { t } = useI18n()
const { experience, education, certificates } = useContent()
const root = useReveal()
</script>

<template>
  <section id="experience" ref="root" class="reveal section-snap border-t border-white/[0.08] py-24 lg:py-32">
    <div class="section-shell">
      <h2 class="section-title reveal-item">{{ t('experience.title') }}</h2>
      <p class="section-lead reveal-item">
        {{ t('experience.lead') }}
      </p>
      <div class="reveal-item reveal-item--rule mt-10 h-px w-24 bg-gradient-to-r from-copper/45 to-transparent" aria-hidden="true" />

      <ol class="mt-14 space-y-0">
        <li
          v-for="item in experience"
          :key="`${item.company}-${item.period}`"
          class="reveal-item grid gap-3 border-t border-white/[0.08] py-10 md:grid-cols-[220px_1fr] md:gap-12"
        >
          <div>
            <p class="font-mono text-xs uppercase tracking-[0.2em] text-parchment-soft">{{ item.period }}</p>
            <p class="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-parchment">{{ item.company }}</p>
            <p class="mt-2 text-sm text-copper">{{ item.position }}</p>
          </div>
          <div>
            <ul class="space-y-2 font-light leading-relaxed text-parchment-muted">
              <li v-for="line in item.description" :key="line">
                {{ line }}
              </li>
            </ul>
            <p class="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-parchment-soft">
              {{ item.tech.join(' · ') }}
            </p>

            <div v-if="item.highlights?.length" class="mt-8 space-y-6">
              <article
                v-for="highlight in item.highlights"
                :key="highlight.title"
                class="surface-panel rounded-[2px] p-5"
              >
                <h3 class="font-display text-xl font-medium tracking-[-0.02em] text-parchment">
                  <a
                    v-if="highlight.url"
                    :href="highlight.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="transition-colors duration-400 ease-editorial hover:text-copper"
                  >
                    {{ highlight.title }}
                  </a>
                  <span v-else>{{ highlight.title }}</span>
                </h3>
                <ul class="mt-3 space-y-2 text-sm font-light leading-relaxed text-parchment-muted">
                  <li v-for="point in highlight.points" :key="point">
                    {{ point }}
                  </li>
                </ul>
                <p v-if="highlight.result" class="mt-3 text-sm text-copper">
                  {{ highlight.result }}
                </p>
              </article>
            </div>
          </div>
        </li>
      </ol>

      <div class="mt-10 grid gap-10 border-t border-white/[0.08] pt-12 md:grid-cols-2">
        <div class="reveal-item">
          <h3 class="font-display text-2xl font-medium tracking-[-0.02em] text-parchment">{{ t('experience.education') }}</h3>
          <ul class="mt-5 space-y-5">
            <li v-for="item in education" :key="item.title">
              <p class="font-mono text-xs uppercase tracking-[0.2em] text-copper">{{ item.year }}</p>
              <p class="mt-1 font-medium text-parchment">{{ item.title }}</p>
              <p class="text-sm font-light text-parchment-muted">{{ item.faculty }} · {{ item.degree }}</p>
            </li>
          </ul>
        </div>
        <div class="reveal-item">
          <h3 class="font-display text-2xl font-medium tracking-[-0.02em] text-parchment">{{ t('experience.certificates') }}</h3>
          <ul class="mt-5 space-y-5">
            <li v-for="item in certificates" :key="item.title">
              <p class="font-mono text-xs uppercase tracking-[0.2em] text-copper">{{ item.year }}</p>
              <p class="mt-1 font-medium text-parchment">{{ item.title }}</p>
              <p class="text-sm font-light text-parchment-muted">{{ item.issuer }}</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
