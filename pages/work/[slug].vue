<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { site, projects, projectBySlug } = useContent()

const slug = computed(() => String(route.params.slug || ''))
const project = computed(() => projectBySlug(slug.value))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Not Found' })
}

useSiteSeo({
  title: t('seo.workTitle', {
    project: project.value?.title ?? 'Work',
    name: site.value.name,
  }),
  description: project.value?.summary,
  path: `/work/${slug.value}`,
  type: 'article',
})

const siblings = computed(() => {
  const list = projects.value
  const index = list.findIndex((item) => item.slug === slug.value)
  return {
    prev: index > 0 ? list[index - 1] : null,
    next: index >= 0 && index < list.length - 1 ? list[index + 1] : null,
  }
})
</script>

<template>
  <main v-if="project" class="pb-24">
    <section class="border-b border-white/[0.08] py-16 sm:py-24">
      <div class="section-shell">
        <NuxtLink
          :to="`${localePath('/')}#work`"
          class="font-mono text-xs uppercase tracking-[0.2em] text-parchment-soft hover:text-copper"
        >
          {{ t('work.back') }}
        </NuxtLink>
        <p class="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-[#C4A35A]">
          {{ project.tech.join(' · ') }}
        </p>
        <h1 class="mt-4 max-w-4xl font-display text-5xl font-medium tracking-[-0.02em] text-parchment sm:text-6xl">
          {{ project.title }}
        </h1>
        <p class="section-lead mt-5">
          {{ project.summary }}
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a
            v-if="project.demo"
            :href="project.demo"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >
            {{ t('work.liveDemo') }}
          </a>
          <a
            v-if="project.github"
            :href="project.github"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-ghost"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>

    <section class="section-shell grid gap-12 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
      <div class="space-y-12">
        <article>
          <h2 class="font-display text-3xl font-medium tracking-[-0.02em] text-parchment">{{ t('work.problem') }}</h2>
          <p class="mt-4 max-w-measure font-light leading-relaxed text-parchment-muted">
            {{ project.problem }}
          </p>
        </article>
        <article>
          <h2 class="font-display text-3xl font-medium tracking-[-0.02em] text-parchment">{{ t('work.decisions') }}</h2>
          <ul class="mt-4 max-w-measure space-y-3 font-light leading-relaxed text-parchment-muted">
            <li v-for="decision in project.decisions" :key="decision">
              {{ decision }}
            </li>
          </ul>
        </article>
        <article>
          <h2 class="font-display text-3xl font-medium tracking-[-0.02em] text-parchment">{{ t('work.outcome') }}</h2>
          <p class="mt-4 max-w-measure font-light leading-relaxed text-parchment-muted">
            {{ project.outcome }}
          </p>
        </article>
      </div>

      <ProjectMedia :project="project" ratio="case" />
    </section>

    <nav
      class="section-shell flex flex-wrap justify-between gap-4 border-t border-white/[0.08] pt-10"
      :aria-label="t('work.neighbors')"
    >
      <NuxtLink
        v-if="siblings.prev"
        :to="localePath(`/work/${siblings.prev.slug}`)"
        class="font-mono text-xs uppercase tracking-[0.16em] text-parchment-soft hover:text-copper"
      >
        ← {{ siblings.prev.title }}
      </NuxtLink>
      <span v-else />
      <NuxtLink
        v-if="siblings.next"
        :to="localePath(`/work/${siblings.next.slug}`)"
        class="font-mono text-xs uppercase tracking-[0.16em] text-parchment-soft hover:text-copper"
      >
        {{ siblings.next.title }} →
      </NuxtLink>
    </nav>
  </main>
</template>
