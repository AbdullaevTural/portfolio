<script setup lang="ts">
import type { Project } from '~/data/projects'

const props = withDefaults(
  defineProps<{
    project: Pick<Project, 'title' | 'tech' | 'accent' | 'image' | 'demo'>
    ratio?: 'work' | 'case'
  }>(),
  { ratio: 'work' },
)

const { t } = useI18n()

const ratioClass = computed(() =>
  props.ratio === 'case' ? 'aspect-[4/3]' : 'aspect-[16/10]',
)
</script>

<template>
  <div
    class="relative overflow-hidden rounded-[2px] border border-white/[0.08] bg-ink-raised transition-[border-color] duration-500 ease-editorial group-hover:border-copper/35"
    :class="ratioClass"
  >
    <img
      v-if="project.image"
      :src="project.image"
      :alt="project.title"
      class="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
      loading="lazy"
    >

    <div
      v-else
      class="flex h-full w-full flex-col justify-between p-5 sm:p-6"
      :style="{
        background: `linear-gradient(155deg, ${project.accent}18 0%, transparent 42%), #111114`,
      }"
      role="img"
      :aria-label="project.title"
    >
      <p class="font-mono text-xs uppercase tracking-[0.2em] text-parchment-soft">
        {{ project.demo ? t('work.demoAvailable') : t('work.demoUnavailable') }}
      </p>
      <div>
        <p class="font-display text-3xl font-medium tracking-[-0.02em] text-parchment sm:text-4xl">
          {{ project.title }}
        </p>
        <p class="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-parchment-muted">
          {{ project.tech.join(' · ') }}
        </p>
      </div>
    </div>
  </div>
</template>
