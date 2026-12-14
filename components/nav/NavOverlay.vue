<script lang="ts">
export interface NavItem {
  id: string
  label: string
  href: string
  preview: string
}
</script>

<script setup lang="ts">
import { SITE_LOCALES } from '~/utils/siteConstants'

const props = defineProps<{
  open: boolean
  items: readonly NavItem[]
  activeId: string | null
  homePath: string
}>()

const emit = defineEmits<{ close: [] }>()

const { t, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const { site } = useContent()
const { $lenis } = useNuxtApp()

const panel = ref<HTMLElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const hoveredId = ref<string | null>(null)

const previewId = computed(() => hoveredId.value ?? props.activeId ?? props.items[0]?.id ?? null)
const previewItem = computed(() => props.items.find((item) => item.id === previewId.value) ?? null)
const previewIndex = computed(() => props.items.findIndex((item) => item.id === previewId.value))

const socials = computed(() => site.value.socials.filter((social) => !social.href.startsWith('mailto:')))

const pad = (n: number) => String(n + 1).padStart(2, '0')

type Lenis = { stop: () => void; start: () => void } | null | undefined

const lockScroll = (locked: boolean) => {
  const lenis = $lenis as Lenis
  const root = document.documentElement
  if (locked) {
    const gutter = window.innerWidth - root.clientWidth
    root.style.overflow = 'hidden'
    root.style.paddingRight = gutter > 0 ? `${gutter}px` : ''
    lenis?.stop()
    return
  }
  root.style.overflow = ''
  root.style.paddingRight = ''
  lenis?.start()
}

const focusables = () =>
  Array.from(
    panel.value?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? [],
  )

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
    return
  }
  if (event.key !== 'Tab') return

  const nodes = focusables()
  if (!nodes.length) return
  const first = nodes[0]
  const last = nodes[nodes.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (!import.meta.client) return
    lockScroll(isOpen)
    hoveredId.value = null
    if (isOpen) {
      document.addEventListener('keydown', onKeydown)
      nextTick(() => closeButton.value?.focus({ preventScroll: true }))
    } else {
      document.removeEventListener('keydown', onKeydown)
    }
  },
)

// The anchor-scroll plugin handles this same click, so Lenis must be running before it does
const navigate = () => {
  lockScroll(false)
  emit('close')
}

onBeforeUnmount(() => {
  if (!import.meta.client) return
  document.removeEventListener('keydown', onKeydown)
  if (props.open) lockScroll(false)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="overlay">
      <div
        v-if="open"
        id="site-menu"
        ref="panel"
        class="overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="t('nav.main')"
      >
        <div class="overlay__glow" aria-hidden="true" />

        <div class="overlay__bar">
          <NuxtLink :to="homePath" class="group inline-flex items-center gap-3" :aria-label="site.shortName" @click="emit('close')">
            <BrandLogo :size="28" />
            <span class="overlay__meta hidden sm:inline">{{ site.shortName }}</span>
          </NuxtLink>

          <span class="overlay__meta hidden md:inline">{{ t('nav.menu') }} — {{ pad(items.length - 1) }}</span>

          <button ref="closeButton" type="button" class="overlay__close" @click="emit('close')">
            <span class="overlay__meta">{{ t('nav.close') }}</span>
            <span class="overlay__close-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
              </svg>
            </span>
          </button>
        </div>

        <div class="overlay__body">
          <nav class="overlay__nav" :aria-label="t('nav.mobile')" @mouseleave="hoveredId = null">
            <ol class="overlay__list">
              <li
                v-for="(item, i) in items"
                :key="item.id"
                class="overlay__row"
                :style="{ '--i': i }"
              >
                <a
                  :href="item.href"
                  class="overlay__link"
                  :class="{
                    'is-hovered': hoveredId === item.id,
                    'is-dimmed': hoveredId !== null && hoveredId !== item.id,
                    'is-active': activeId === item.id,
                  }"
                  :aria-current="activeId === item.id ? 'location' : undefined"
                  @mouseenter="hoveredId = item.id"
                  @focus="hoveredId = item.id"
                  @click="navigate"
                >
                  <span class="overlay__index">{{ pad(i) }}</span>
                  <span class="overlay__label">{{ item.label }}</span>
                  <span class="overlay__arrow" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M8 20L20 8M10 8h10v10" stroke="currentColor" stroke-width="1.2" stroke-linecap="square" />
                    </svg>
                  </span>
                </a>
              </li>
            </ol>
          </nav>

          <aside class="overlay__preview" aria-hidden="true">
            <Transition name="preview" mode="out-in">
              <div v-if="previewItem" :key="previewItem.id" class="preview">
                <div class="preview__frame">
                  <svg class="preview__art" viewBox="0 0 320 220" fill="none">
                    <g v-if="previewItem.id === 'work'" class="preview__lines">
                      <line v-for="n in 5" :key="n" x1="24" :y1="30 + n * 32" x2="296" :y2="30 + n * 32" />
                      <rect x="196" y="54" width="100" height="64" class="preview__fill" />
                      <text x="24" y="52" class="preview__mono">INDEX / SELECTED</text>
                    </g>
                    <g v-else-if="previewItem.id === 'ai'" class="preview__lines">
                      <line x1="70" y1="60" x2="160" y2="110" />
                      <line x1="70" y1="160" x2="160" y2="110" />
                      <line x1="160" y1="110" x2="250" y2="70" />
                      <line x1="160" y1="110" x2="250" y2="150" />
                      <line x1="250" y1="70" x2="250" y2="150" />
                      <circle cx="70" cy="60" r="5" />
                      <circle cx="70" cy="160" r="5" />
                      <circle cx="160" cy="110" r="10" class="preview__fill preview__pulse" />
                      <circle cx="250" cy="70" r="5" />
                      <circle cx="250" cy="150" r="5" />
                    </g>
                    <g v-else-if="previewItem.id === 'experience'" class="preview__lines">
                      <line x1="40" y1="110" x2="280" y2="110" />
                      <g v-for="n in 4" :key="n">
                        <line :x1="40 + (n - 1) * 80" y1="96" :x2="40 + (n - 1) * 80" y2="124" />
                        <circle :cx="40 + (n - 1) * 80" cy="110" r="4" :class="{ preview__fill: n === 4 }" />
                      </g>
                      <text x="40" y="160" class="preview__mono">TIMELINE</text>
                    </g>
                    <g v-else-if="previewItem.id === 'skills'" class="preview__lines">
                      <template v-for="row in 4" :key="row">
                        <rect
                          v-for="col in 7"
                          :key="col"
                          :x="38 + (col - 1) * 36"
                          :y="34 + (row - 1) * 40"
                          width="26"
                          height="26"
                          :class="{ preview__fill: (row * col) % 5 === 1 }"
                        />
                      </template>
                    </g>
                    <g v-else class="preview__lines">
                      <circle cx="160" cy="110" r="22" class="preview__fill" />
                      <circle cx="160" cy="110" r="48" class="preview__ring" />
                      <circle cx="160" cy="110" r="78" class="preview__ring preview__ring--late" />
                    </g>
                  </svg>
                  <span class="preview__corner preview__corner--tl" />
                  <span class="preview__corner preview__corner--br" />
                </div>
                <div class="preview__caption">
                  <span class="overlay__meta">{{ pad(previewIndex) }} / {{ pad(items.length - 1) }}</span>
                  <p class="preview__text">{{ previewItem.preview }}</p>
                </div>
              </div>
            </Transition>
          </aside>
        </div>

        <div class="overlay__footer">
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a :href="`mailto:${site.email}`" class="overlay__foot-link">{{ site.email }}</a>
            <a
              v-for="social in socials"
              :key="social.href"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="overlay__foot-link"
            >
              {{ social.label }}
            </a>
          </div>
          <div class="flex items-center gap-4">
            <a :href="site.resumeHref" :download="site.resumeFilename" class="overlay__foot-link text-copper">
              {{ t('nav.resumeDownload') }} ↓
            </a>
            <div class="flex items-center gap-1" role="group" :aria-label="t('nav.langLabel')">
              <NuxtLink
                v-for="item in SITE_LOCALES"
                :key="item.code"
                :to="switchLocalePath(item.code)"
                class="overlay__lang"
                :class="{ 'is-current': locale === item.code }"
                :aria-current="locale === item.code ? 'true' : undefined"
                @click="emit('close')"
              >
                {{ t(item.labelKey) }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay {
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  flex-direction: column;
  background: #050506;
  color: #f4f2ed;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.overlay__glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(60% 50% at 85% 20%, rgba(201, 168, 106, 0.08), transparent 70%),
    linear-gradient(180deg, transparent 70%, rgba(201, 168, 106, 0.03));
}

.overlay__bar,
.overlay__body,
.overlay__footer {
  position: relative;
  width: 100%;
  max-width: 88rem;
  margin: 0 auto;
  padding-inline: clamp(1.25rem, 4vw, 3rem);
}

.overlay__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  height: 5.5rem;
}

.overlay__meta {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.6875rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #8a8780;
}

.overlay__close {
  display: inline-flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.25rem;
  border-radius: 999px;
}

.overlay__close-icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  transition:
    border-color 400ms var(--ease),
    color 400ms var(--ease),
    transform 600ms var(--ease);
}

.overlay__close:hover .overlay__close-icon,
.overlay__close:focus-visible .overlay__close-icon {
  border-color: rgba(201, 168, 106, 0.5);
  color: #c9a86a;
  transform: rotate(90deg);
}

.overlay__body {
  flex: 1;
  display: grid;
  align-items: center;
  gap: 3rem;
  padding-block: 1.5rem;
}

@media (min-width: 1024px) {
  .overlay__body {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
    gap: 5rem;
  }
}

.overlay__list {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.overlay__row {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  opacity: 0;
  transform: translateY(2.25rem);
  animation: row-in 900ms var(--ease) forwards;
  animation-delay: calc(160ms + var(--i) * 70ms);
}

@keyframes row-in {
  to {
    opacity: 1;
    transform: none;
  }
}

.overlay__link {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem;
  min-height: 4.5rem;
  padding-block: clamp(0.75rem, 1.6vh, 1.25rem);
  outline: none;
  transition: opacity 500ms var(--ease);
}

.overlay__index {
  align-self: start;
  padding-top: 0.9em;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  color: #6e6a63;
  transition: color 400ms var(--ease);
}

.overlay__label {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(2.75rem, 7.2vw, 6.25rem);
  font-weight: 400;
  line-height: 0.95;
  letter-spacing: -0.02em;
  transform-origin: left center;
  transition:
    transform 700ms var(--ease),
    color 400ms var(--ease);
}

.overlay__arrow {
  color: #c9a86a;
  opacity: 0;
  transform: translate(-0.75rem, 0.75rem);
  transition:
    opacity 400ms var(--ease),
    transform 600ms var(--ease);
}

.overlay__link.is-dimmed {
  opacity: 0.32;
}

.overlay__link.is-hovered .overlay__label,
.overlay__link:focus-visible .overlay__label {
  color: #e2c48d;
  font-style: italic;
  transform: translateX(0.5rem) scale(1.03);
}

.overlay__link.is-hovered .overlay__index,
.overlay__link:focus-visible .overlay__index,
.overlay__link.is-active .overlay__index {
  color: #c9a86a;
}

.overlay__link.is-hovered .overlay__arrow,
.overlay__link:focus-visible .overlay__arrow {
  opacity: 1;
  transform: none;
}

.overlay__link:focus-visible {
  box-shadow: inset 2px 0 0 #c9a86a;
}

.overlay__preview {
  display: none;
}

@media (min-width: 1024px) {
  .overlay__preview {
    display: block;
    opacity: 0;
    animation: row-in 1000ms var(--ease) 420ms forwards;
  }
}

.preview__frame {
  position: relative;
  aspect-ratio: 16 / 11;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background:
    linear-gradient(135deg, rgba(201, 168, 106, 0.06), transparent 55%),
    rgba(255, 255, 255, 0.015);
  overflow: hidden;
}

.preview__art {
  width: 100%;
  height: 100%;
}

.preview__lines {
  stroke: rgba(244, 242, 237, 0.28);
  stroke-width: 1;
}

.preview__lines :deep(line),
.preview__lines :deep(rect),
.preview__lines :deep(circle) {
  stroke-dasharray: 400;
  stroke-dashoffset: 400;
  animation: draw 1400ms var(--ease) forwards;
}

.preview__fill {
  fill: rgba(201, 168, 106, 0.22);
  stroke: #c9a86a;
}

.preview__mono {
  fill: #6e6a63;
  stroke: none;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: 0.2em;
}

.preview__pulse,
.preview__ring {
  transform-box: fill-box;
  transform-origin: center;
}

.preview__pulse {
  animation:
    draw 1400ms var(--ease) forwards,
    pulse 2.8s ease-in-out 1s infinite;
}

.preview__ring {
  stroke: rgba(201, 168, 106, 0.35);
  animation:
    draw 1400ms var(--ease) forwards,
    pulse 3.2s ease-in-out 1s infinite;
}

.preview__ring--late {
  animation-delay: 0ms, 1.6s;
}

@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes pulse {
  50% {
    transform: scale(1.08);
    opacity: 0.6;
  }
}

.preview__corner {
  position: absolute;
  width: 0.875rem;
  height: 0.875rem;
  border-color: #c9a86a;
  border-style: solid;
}

.preview__corner--tl {
  top: 0.75rem;
  left: 0.75rem;
  border-width: 1px 0 0 1px;
}

.preview__corner--br {
  right: 0.75rem;
  bottom: 0.75rem;
  border-width: 0 1px 1px 0;
}

.preview__caption {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.preview__text {
  max-width: 34ch;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: #a39e93;
}

.overlay__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding-block: 1.5rem 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  opacity: 0;
  animation: row-in 900ms var(--ease) 520ms forwards;
}

.overlay__foot-link {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.6875rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #a39e93;
  transition: color 400ms var(--ease);
}

.overlay__foot-link:hover,
.overlay__foot-link:focus-visible {
  color: #e2c48d;
}

.overlay__lang {
  padding: 0.375rem 0.625rem;
  border-radius: 999px;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.6875rem;
  letter-spacing: 0.18em;
  color: #8a8780;
  transition:
    color 400ms var(--ease),
    background-color 400ms var(--ease);
}

.overlay__lang:hover {
  color: #f4f2ed;
}

.overlay__lang.is-current {
  background: #c9a86a;
  color: #08080a;
}

/* Overlay enter / leave: curtain from the top */
.overlay-enter-active {
  transition:
    clip-path 800ms cubic-bezier(0.76, 0, 0.24, 1),
    opacity 400ms ease;
}

.overlay-leave-active {
  transition:
    clip-path 650ms cubic-bezier(0.76, 0, 0.24, 1),
    opacity 650ms ease;
}

.overlay-enter-from {
  clip-path: inset(0 0 100% 0);
}

.overlay-leave-to {
  clip-path: inset(0 0 100% 0);
  opacity: 0.4;
}

.overlay-enter-to,
.overlay-leave-from {
  clip-path: inset(0 0 0 0);
}

.preview-enter-active,
.preview-leave-active {
  transition:
    opacity 350ms var(--ease),
    transform 450ms var(--ease);
}

.preview-enter-from {
  opacity: 0;
  transform: translateY(0.75rem) scale(0.98);
}

.preview-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}

@media (prefers-reduced-motion: reduce) {
  .overlay__row,
  .overlay__footer,
  .overlay__preview,
  .preview__lines :deep(*) {
    animation: none !important;
    opacity: 1;
    transform: none;
    stroke-dashoffset: 0;
  }

  .overlay__label {
    transform: none !important;
  }
}
</style>
