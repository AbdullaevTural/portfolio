<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    text: string
    /** Delay before typing starts, ms (lets the reveal animation settle). */
    delay?: number
    /** Base time per character, ms. */
    speed?: number
    /** Pause after the text is fully typed before typing it again, ms; negative disables looping. */
    restartDelay?: number
  }>(),
  { delay: 500, speed: 38, restartDelay: -1 },
)

const PUNCTUATION_PAUSE = 220
const JITTER = 0.6

const reduced = useReducedMotion()
const typed = ref(props.text)
const typing = ref(false)
const done = ref(true)

let timer: ReturnType<typeof setTimeout> | null = null

function stop() {
  if (timer) clearTimeout(timer)
  timer = null
}

function charDelay(ch: string): number {
  const base = props.speed * (1 - JITTER / 2 + Math.random() * JITTER)
  return /[,.—:;!?]/.test(ch) ? base + PUNCTUATION_PAUSE : base
}

function typeNext(index: number) {
  const chars = [...props.text]
  if (index > chars.length) {
    typing.value = false
    if (props.restartDelay >= 0) {
      timer = setTimeout(start, props.restartDelay)
    } else {
      done.value = true
    }
    return
  }
  typed.value = chars.slice(0, index).join('')
  timer = setTimeout(() => typeNext(index + 1), charDelay(chars[index - 1] ?? ''))
}

function start() {
  stop()
  if (reduced.value) {
    typed.value = props.text
    typing.value = false
    done.value = true
    return
  }
  typed.value = ''
  done.value = false
  typing.value = true
  timer = setTimeout(() => typeNext(1), props.delay)
}

const root = ref<HTMLElement | null>(null)
let inView = true
let visibilityObserver: IntersectionObserver | null = null

/** Off-screen: freeze on the full text and stop timers; typing restarts when it scrolls back in. */
function onVisibility(visible: boolean) {
  if (visible === inView) return
  inView = visible
  if (visible) {
    start()
    return
  }
  stop()
  typed.value = props.text
  typing.value = false
}

onMounted(() => {
  start()
  if (typeof IntersectionObserver !== 'undefined' && root.value) {
    visibilityObserver = new IntersectionObserver(([entry]) => onVisibility(Boolean(entry?.isIntersecting)))
    visibilityObserver.observe(root.value)
  }
})
watch(() => props.text, () => {
  if (inView) start()
  else typed.value = props.text
})
watch(reduced, (isReduced) => {
  if (isReduced) start()
})
onBeforeUnmount(() => {
  stop()
  visibilityObserver?.disconnect()
})
</script>

<template>
  <span ref="root" class="typewriter">
    <span class="typewriter__ghost" aria-hidden="true">{{ text }}</span>
    <span class="typewriter__live" aria-hidden="true">{{ typed }}<span
        class="typewriter__caret"
        :class="{ 'typewriter__caret--done': done, 'typewriter__caret--typing': typing }"
      /></span>
    <span class="sr-only">{{ text }}</span>
  </span>
</template>

<style scoped>
.typewriter {
  display: inline-grid;
}

.typewriter__ghost,
.typewriter__live {
  grid-area: 1 / 1;
}

.typewriter__ghost {
  visibility: hidden;
}

.typewriter__caret {
  display: inline-block;
  width: 0.06em;
  height: 0.9em;
  margin-left: 0.06em;
  vertical-align: -0.08em;
  background: currentColor;
  animation: typewriter-blink 1s steps(1) infinite;
  transition: opacity 0.6s ease 1.6s;
}

.typewriter__caret--typing {
  animation: none;
}

.typewriter__caret--done {
  animation: none;
  opacity: 0;
}

@keyframes typewriter-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .typewriter__caret {
    display: none;
  }
}
</style>
