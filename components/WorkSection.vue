<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { featuredProjects } = useContent()
const root = useReveal()
</script>

<template>
  <section id="work" ref="root" class="reveal section-snap border-t border-white/[0.08] py-24 lg:py-32">
    <div class="section-shell">
      <h2 class="section-title reveal-item">{{ t('work.title') }}</h2>
      <p class="section-lead reveal-item">
        {{ t('work.lead') }}
      </p>
      <div class="reveal-item reveal-item--rule mt-10 h-px w-24 bg-gradient-to-r from-copper/50 to-transparent" aria-hidden="true" />

      <ul class="mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        <li
          v-for="project in featuredProjects"
          :key="project.slug"
          class="reveal-item group grid gap-6 py-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center md:gap-12"
        >
          <div>
            <p class="font-mono text-xs uppercase tracking-[0.2em] text-[#C4A35A]">
              {{ project.tech.join(' · ') }}
            </p>
            <h3 class="mt-4 font-display text-3xl font-medium tracking-[-0.02em] text-parchment sm:text-4xl">
              <NuxtLink
                :to="localePath(`/work/${project.slug}`)"
                class="transition-colors duration-400 ease-editorial hover:text-copper"
              >
                {{ project.title }}
              </NuxtLink>
            </h3>
            <p class="mt-4 max-w-measure font-light leading-relaxed text-parchment-muted">
              {{ project.summary }}
            </p>
            <div class="mt-6 flex flex-wrap gap-3">
              <NuxtLink :to="localePath(`/work/${project.slug}`)" class="btn-ghost !py-2">
                {{ t('work.caseStudy') }}
              </NuxtLink>
              <a
                v-if="project.demo"
                :href="project.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary !py-2"
              >
                {{ t('work.liveDemo') }}
              </a>
            </div>
          </div>

          <NuxtLink
            :to="localePath(`/work/${project.slug}`)"
            class="reveal-item reveal-item--media block overflow-hidden transition duration-500 ease-editorial group-hover:brightness-110"
          >
            <ProjectMedia :project="project" ratio="work" />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
