<script setup lang="ts">
const { t } = useI18n()
const reduced = useReducedMotion()

type Phase = 'boot' | 'exit' | 'done'
const phase = ref<Phase>('boot')
const pulse = ref(false)

const visible = computed(() => phase.value !== 'done')

onMounted(() => {
  requestAnimationFrame(() => {
    pulse.value = true
  })

  const minMs = reduced.value ? 200 : 2000
  const started = performance.now()
  let finished = false

  const finishBoot = async () => {
    if (finished) return
    finished = true

    const wait = Math.max(0, minMs - (performance.now() - started))
    if (wait > 0) await new Promise((r) => setTimeout(r, wait))

    if (reduced.value) {
      phase.value = 'done'
      return
    }

    phase.value = 'exit'
    window.setTimeout(() => {
      phase.value = 'done'
    }, 780)
  }

  if (document.readyState === 'complete') {
    void finishBoot()
  } else {
    window.addEventListener('load', () => void finishBoot(), { once: true })
    window.setTimeout(() => void finishBoot(), 3200)
  }
})
</script>

<template>
  <div
    v-if="visible"
    class="app-splash"
    :class="{
      'app-splash--pulse': pulse && phase === 'boot',
      'app-splash--exit': phase === 'exit',
    }"
    role="status"
    aria-live="polite"
    :aria-busy="phase === 'boot'"
    :aria-label="t('splash.loading')"
  >
    <div class="app-splash__veil" />

    <div class="app-splash__stage">
      <div class="app-splash__ring" aria-hidden="true" />
      <div class="app-splash__mark">
        <BrandLogo :size="88" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.app-splash {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  pointer-events: auto;
  overflow: hidden;
}

.app-splash__veil {
  position: absolute;
  inset: 0;
  background: #08080a;
  transition:
    opacity 720ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 720ms cubic-bezier(0.22, 1, 0.36, 1);
}

.app-splash__stage {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 7.5rem;
  height: 7.5rem;
  transition:
    transform 720ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 520ms cubic-bezier(0.22, 1, 0.36, 1);
}

.app-splash__mark {
  position: relative;
  z-index: 2;
  transform: scale(1);
  filter: drop-shadow(0 0 18px rgba(201, 168, 106, 0.22));
}

.app-splash__ring {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  border: 1px solid rgba(201, 168, 106, 0.28);
  opacity: 0.85;
  transform: scale(0.86);
}

.app-splash__ring::after {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  border: 1px solid transparent;
  border-top-color: rgba(226, 196, 141, 0.95);
  border-right-color: rgba(201, 168, 106, 0.35);
  animation: splash-spin 1.1s linear infinite;
}

.app-splash--pulse .app-splash__mark {
  animation: splash-breathe 1.35s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

.app-splash--pulse .app-splash__ring {
  animation: splash-ring 1.35s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

.app-splash--exit {
  pointer-events: none;
}

.app-splash--exit .app-splash__veil {
  opacity: 0;
}

.app-splash--exit .app-splash__stage {
  transform: scale(18);
  opacity: 0;
}

.app-splash--exit .app-splash__ring::after {
  animation: none;
  opacity: 0;
}

@keyframes splash-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes splash-breathe {
  0%,
  100% {
    transform: scale(1);
  }
  35% {
    transform: scale(0.86);
  }
  70% {
    transform: scale(1.08);
  }
}

@keyframes splash-ring {
  0%,
  100% {
    transform: scale(0.86);
    opacity: 0.75;
  }
  35% {
    transform: scale(0.78);
    opacity: 0.55;
  }
  70% {
    transform: scale(1);
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-splash__ring::after,
  .app-splash--pulse .app-splash__mark,
  .app-splash--pulse .app-splash__ring {
    animation: none;
  }

  .app-splash--exit .app-splash__stage {
    transform: none;
  }
}
</style>
