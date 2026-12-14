<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'
import type { NavItem } from '~/components/nav/NavOverlay.vue'
import { SITE_LOCALES } from '~/utils/siteConstants'

const NAV_SECTIONS = ['work', 'ai', 'experience', 'skills', 'contact'] as const
const OBSERVED_SECTIONS = ['hero', 'work', 'ai', 'brands', 'experience', 'skills', 'contact'] as const

const { t, locale } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { site } = useContent()

const open = ref(false)
const toggleButton = ref<HTMLButtonElement | null>(null)
const { activeId, pastHero } = useActiveSection(OBSERVED_SECTIONS)

const homePath = computed(() => localePath('/'))
const isHome = computed(() => route.path.replace(/\/$/, '') === homePath.value.replace(/\/$/, ''))
const currentId = computed(() => (isHome.value ? activeId.value : null))

const navItems = computed<NavItem[]>(() =>
  NAV_SECTIONS.map((id) => ({
    id,
    label: t(`nav.${id}`),
    href: `${homePath.value}#${id}`,
    preview: t(`nav.preview.${id}`),
  })),
)

const close = () => {
  open.value = false
}

watch(open, (isOpen, wasOpen) => {
  if (!isOpen && wasOpen) nextTick(() => toggleButton.value?.focus({ preventScroll: true }))
})

watch(() => route.fullPath, close)

/* Sliding indicator under the active desktop link */
const linkEls = ref<HTMLElement[]>([])
const indicator = ref<{ x: number; w: number } | null>(null)

const setLinkRef = (el: Element | ComponentPublicInstance | null, index: number) => {
  if (el instanceof HTMLElement) linkEls.value[index] = el
}

const measureIndicator = () => {
  const index = NAV_SECTIONS.findIndex((id) => id === currentId.value)
  const el = index >= 0 ? linkEls.value[index] : null
  indicator.value = el ? { x: el.offsetLeft, w: el.offsetWidth } : null
}

watch([currentId, locale, pastHero], () => nextTick(measureIndicator))

onMounted(() => {
  measureIndicator()
  document.fonts?.ready.then(measureIndicator)
  window.addEventListener('resize', measureIndicator, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', measureIndicator)
})
</script>

<template>
  <header class="site-header">
    <div class="capsule-wrap">
      <div class="capsule" :class="{ 'is-compact': pastHero, 'is-hidden': open }">
        <NuxtLink :to="homePath" class="capsule__brand group" :aria-label="site.shortName">
          <BrandLogo :size="pastHero ? 24 : 28" />
          <span class="capsule__name hidden sm:inline">{{ site.shortName }}</span>
        </NuxtLink>

        <nav class="capsule__nav hidden lg:flex" :aria-label="t('nav.main')">
          <span
            class="capsule__indicator"
            :class="{ 'is-visible': indicator }"
            :style="indicator ? { transform: `translateX(${indicator.x}px)`, width: `${indicator.w}px` } : undefined"
            aria-hidden="true"
          />
          <a
            v-for="(item, i) in navItems"
            :key="item.id"
            :ref="(el) => setLinkRef(el, i)"
            :href="item.href"
            class="capsule__link"
            :class="{ 'is-active': currentId === item.id }"
            :aria-current="currentId === item.id ? 'location' : undefined"
          >
            {{ item.label }}
          </a>
        </nav>

        <div class="capsule__end">
          <span class="capsule__status hidden md:inline-flex">
            <span class="capsule__dot" aria-hidden="true" />
            <span class="capsule__status-text">{{ t('nav.available') }}</span>
          </span>

          <div class="capsule__langs hidden lg:flex" role="group" :aria-label="t('nav.langLabel')">
            <NuxtLink
              v-for="item in SITE_LOCALES"
              :key="item.code"
              :to="switchLocalePath(item.code)"
              class="capsule__lang"
              :class="{ 'is-current': locale === item.code }"
              :aria-current="locale === item.code ? 'true' : undefined"
            >
              {{ t(item.labelKey) }}
            </NuxtLink>
          </div>

          <button
            ref="toggleButton"
            type="button"
            class="capsule__toggle"
            :aria-expanded="open"
            aria-controls="site-menu"
            @click="open = !open"
          >
            <span class="capsule__toggle-label hidden sm:inline">{{ t('nav.menu') }}</span>
            <span class="sr-only">{{ open ? t('nav.closeMenu') : t('nav.openMenu') }}</span>
            <span class="capsule__burger" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>
    </div>

    <NavOverlay :open="open" :items="navItems" :active-id="currentId" :home-path="homePath" @close="close" />
  </header>
</template>

<style scoped>
/* In-flow spacer keeps the page layout identical to the old sticky header */
.site-header {
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  z-index: 40;
  height: 4rem;
}

.capsule-wrap {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  display: flex;
  justify-content: center;
  padding: 0.75rem 0.75rem 0;
  pointer-events: none;
}

@media (min-width: 640px) {
  .capsule-wrap {
    padding-top: 1rem;
  }
}

.capsule {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: min(100%, 76rem);
  height: 3.5rem;
  padding: 0 0.375rem 0 1rem;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 999px;
  background: rgba(8, 8, 10, 0.32);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
  transition:
    width 700ms var(--ease),
    height 700ms var(--ease),
    background-color 600ms var(--ease),
    border-color 600ms var(--ease),
    box-shadow 600ms var(--ease),
    transform 600ms var(--ease),
    opacity 400ms var(--ease);
}

.capsule.is-compact {
  width: min(100%, 60rem);
  height: 3rem;
  background: rgba(10, 10, 12, 0.74);
  border-color: rgba(255, 255, 255, 0.09);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 18px 40px -18px rgba(0, 0, 0, 0.7);
}

.capsule.is-hidden {
  opacity: 0;
  transform: translateY(-0.5rem);
}

.capsule__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
  border-radius: 999px;
}

.capsule__name {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.75rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #f4f2ed;
  white-space: nowrap;
  transition:
    opacity 500ms var(--ease),
    max-width 700ms var(--ease);
  max-width: 14rem;
  overflow: hidden;
}

.is-compact .capsule__name {
  opacity: 0;
  max-width: 0;
}

.capsule__nav {
  position: relative;
  align-items: center;
  gap: 0.25rem;
}

.capsule__indicator {
  position: absolute;
  top: 50%;
  left: 0;
  height: 2rem;
  margin-top: -1rem;
  border: 1px solid rgba(201, 168, 106, 0.22);
  border-radius: 999px;
  background: rgba(201, 168, 106, 0.06);
  opacity: 0;
  pointer-events: none;
  transition:
    transform 600ms var(--ease),
    width 600ms var(--ease),
    opacity 400ms var(--ease);
}

.capsule__indicator.is-visible {
  opacity: 1;
}

.capsule__link {
  position: relative;
  padding: 0.5rem 0.95rem;
  border-radius: 999px;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #8a8780;
  white-space: nowrap;
  transition: color 400ms var(--ease);
}

.capsule__link:hover,
.capsule__link:focus-visible {
  color: #f4f2ed;
}

.capsule__link.is-active {
  color: #e2c48d;
}

.capsule__end {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.capsule__status {
  align-items: center;
  gap: 0.5rem;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.6875rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #8a8780;
  white-space: nowrap;
}

.capsule__status-text {
  max-width: 14rem;
  overflow: hidden;
  transition:
    opacity 500ms var(--ease),
    max-width 700ms var(--ease);
}

@media (min-width: 1024px) {
  .is-compact .capsule__status-text {
    opacity: 0;
    max-width: 0;
  }
}

.capsule__dot {
  position: relative;
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 999px;
  background: #c9a86a;
}

.capsule__dot::after {
  content: '';
  position: absolute;
  inset: -0.25rem;
  border-radius: inherit;
  border: 1px solid rgba(201, 168, 106, 0.6);
  animation: ping 2.4s var(--ease) infinite;
}

@keyframes ping {
  0% {
    transform: scale(0.6);
    opacity: 1;
  }
  80%,
  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

.capsule__langs {
  align-items: center;
  gap: 0.125rem;
  padding-left: 0.75rem;
  border-left: 1px solid rgba(255, 255, 255, 0.08);
}

.capsule__lang {
  padding: 0.3rem 0.5rem;
  border-radius: 999px;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.6875rem;
  letter-spacing: 0.18em;
  color: #6e6a63;
  transition: color 400ms var(--ease);
}

.capsule__lang:hover,
.capsule__lang:focus-visible {
  color: #f4f2ed;
}

.capsule__lang.is-current {
  color: #c9a86a;
}

.capsule__toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  height: 2.75rem;
  padding: 0 0.5rem 0 1.125rem;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  color: #f4f2ed;
  transition:
    border-color 400ms var(--ease),
    background-color 400ms var(--ease),
    height 700ms var(--ease);
}

.is-compact .capsule__toggle {
  height: 2.375rem;
}

.capsule__toggle:hover,
.capsule__toggle:focus-visible {
  border-color: rgba(201, 168, 106, 0.45);
  background: rgba(201, 168, 106, 0.08);
}

.capsule__toggle-label {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.6875rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.capsule__burger {
  display: grid;
  place-items: center;
  gap: 0.3rem;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 999px;
  background: #f4f2ed;
  align-content: center;
  transition: background-color 400ms var(--ease);
}

.capsule__burger span {
  display: block;
  width: 0.75rem;
  height: 1px;
  background: #08080a;
  transition: width 500ms var(--ease);
}

.capsule__burger span:last-child {
  width: 0.5rem;
  justify-self: center;
  transform: translateX(0.125rem);
}

.capsule__toggle:hover .capsule__burger {
  background: #c9a86a;
}

.capsule__toggle:hover .capsule__burger span:last-child {
  width: 0.75rem;
  transform: none;
}

/* Small screens: tighter capsule, no width morph */
@media (max-width: 1023px) {
  .capsule,
  .capsule.is-compact {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .capsule__dot::after {
    animation: none;
  }
}
</style>
