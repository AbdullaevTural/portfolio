<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { site } = useContent()

const open = ref(false)
const scrolled = ref(false)

const close = () => {
  open.value = false
}

const onScroll = () => {
  scrolled.value = window.scrollY > 12
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

const navLinks = computed(() => [
  { label: t('nav.work'), href: '#work' },
  { label: t('nav.ai'), href: '#ai' },
  { label: t('nav.experience'), href: '#experience' },
  { label: t('nav.skills'), href: '#skills' },
  { label: t('nav.contact'), href: '#contact' },
])

const homePath = computed(() => localePath('/'))
</script>

<template>
  <header
    class="sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ease-editorial"
    :class="
      scrolled || open
        ? 'border-b border-white/[0.08] bg-[rgba(8,8,10,0.82)] backdrop-blur-md'
        : 'border-b border-transparent bg-transparent'
    "
  >
    <div class="section-shell flex h-16 items-center justify-between gap-4">
      <NuxtLink
        :to="homePath"
        class="group inline-flex items-center"
        :aria-label="site.shortName"
        @click="close"
      >
        <BrandLogo :size="28" />
      </NuxtLink>

      <nav class="hidden items-center gap-7 lg:flex" :aria-label="t('nav.main')">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="`${homePath === '/' ? '' : homePath}${link.href}`"
          class="nav-link"
        >
          {{ link.label }}
        </a>
        <a :href="site.resumeHref" :download="site.resumeFilename" class="btn-ghost !px-3 !py-2">
          {{ t('nav.resume') }}
        </a>
        <div class="flex items-center gap-1 border-l border-white/[0.08] pl-4" :aria-label="t('nav.langLabel')">
          <NuxtLink
            :to="switchLocalePath('ru')"
            class="rounded-[2px] px-2 py-1 font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-400 ease-editorial"
            :class="locale === 'ru' ? 'bg-copper text-ink' : 'text-parchment-muted hover:text-copper'"
          >
            {{ t('nav.langRu') }}
          </NuxtLink>
          <NuxtLink
            :to="switchLocalePath('az')"
            class="rounded-[2px] px-2 py-1 font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-400 ease-editorial"
            :class="locale === 'az' ? 'bg-copper text-ink' : 'text-parchment-muted hover:text-copper'"
          >
            {{ t('nav.langAz') }}
          </NuxtLink>
        </div>
      </nav>

      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/[0.08] text-parchment transition-colors duration-400 ease-editorial hover:border-copper/35 hover:text-copper lg:hidden"
        :aria-expanded="open"
        aria-controls="mobile-nav"
        @click="open = !open"
      >
        <span class="sr-only">{{ open ? t('nav.closeMenu') : t('nav.openMenu') }}</span>
        <svg v-if="!open" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M2 4.5h14M2 9h14M2 13.5h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
        <svg v-else width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      </button>
    </div>

    <div v-if="open" id="mobile-nav" class="border-t border-white/[0.08] bg-ink-raised/95 backdrop-blur-md lg:hidden">
      <nav class="section-shell flex flex-col gap-1 py-3" :aria-label="t('nav.mobile')">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="`${homePath === '/' ? '' : homePath}${link.href}`"
          class="rounded-[2px] px-2 py-3 font-mono text-xs uppercase tracking-[0.22em] text-parchment transition-colors duration-400 ease-editorial hover:bg-white/[0.02] hover:text-copper"
          @click="close"
        >
          {{ link.label }}
        </a>
        <a
          :href="site.resumeHref"
          :download="site.resumeFilename"
          class="rounded-[2px] px-2 py-3 font-mono text-xs uppercase tracking-[0.22em] text-copper"
          @click="close"
        >
          {{ t('nav.resumeDownload') }}
        </a>
        <div class="mt-2 flex gap-2 border-t border-white/[0.08] px-2 pt-3">
          <NuxtLink
            :to="switchLocalePath('ru')"
            class="rounded-[2px] px-3 py-2 font-mono text-xs uppercase tracking-[0.18em]"
            :class="locale === 'ru' ? 'bg-copper text-ink' : 'border border-white/[0.08] text-parchment'"
            @click="close"
          >
            {{ t('nav.langRu') }}
          </NuxtLink>
          <NuxtLink
            :to="switchLocalePath('az')"
            class="rounded-[2px] px-3 py-2 font-mono text-xs uppercase tracking-[0.18em]"
            :class="locale === 'az' ? 'bg-copper text-ink' : 'border border-white/[0.08] text-parchment'"
            @click="close"
          >
            {{ t('nav.langAz') }}
          </NuxtLink>
        </div>
      </nav>
    </div>
  </header>
</template>
