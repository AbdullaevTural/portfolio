<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    size?: number | string
    className?: string
    /** Obsidian plate behind the mark (for dense/favicon-like contexts) */
    plated?: boolean
  }>(),
  {
    size: 28,
    plated: false,
  },
)

const uid = useId().replace(/\W/g, '')
const dim = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <span
    class="brand-logo inline-flex shrink-0 items-center justify-center"
    :class="className"
    :style="{ width: dim, height: dim }"
    aria-hidden="true"
  >
    <svg
      class="brand-logo__svg h-full w-full overflow-visible"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
    >
      <defs>
        <linearGradient
          :id="`gold-${uid}`"
          x1="6"
          y1="3"
          x2="26"
          y2="29"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="#E2C48D" />
          <stop offset="45%" stop-color="#C9A86A" />
          <stop offset="100%" stop-color="#8A7348" />
        </linearGradient>
        <linearGradient
          :id="`gold-deep-${uid}`"
          x1="16"
          y1="2"
          x2="16"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="#D4B67A" />
          <stop offset="55%" stop-color="#A88B52" />
          <stop offset="100%" stop-color="#6E5A38" />
        </linearGradient>
        <linearGradient
          :id="`sheen-${uid}`"
          x1="0"
          y1="0"
          x2="1"
          y2="0"
        >
          <stop offset="0%" stop-color="#F4F2ED" stop-opacity="0" />
          <stop offset="45%" stop-color="#F4F2ED" stop-opacity="0.45" />
          <stop offset="55%" stop-color="#F4F2ED" stop-opacity="0.12" />
          <stop offset="100%" stop-color="#F4F2ED" stop-opacity="0" />
        </linearGradient>
        <clipPath :id="`clip-${uid}`">
          <path d="M16 2.5L26.5 10.2V18.4L16 29.5L5.5 18.4V10.2L16 2.5Z" />
        </clipPath>
      </defs>

      <rect
        v-if="plated"
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="7"
        fill="#08080A"
        stroke="#1A1A1E"
        stroke-width="0.75"
      />

      <!-- Back facets -->
      <path
        d="M16 2.5L26.5 10.2L16 15.2L5.5 10.2L16 2.5Z"
        :fill="`url(#gold-${uid})`"
        opacity="0.92"
      />
      <path
        d="M5.5 10.2L16 15.2L16 29.5L5.5 18.4V10.2Z"
        :fill="`url(#gold-deep-${uid})`"
        opacity="0.95"
      />
      <path
        d="M26.5 10.2L26.5 18.4L16 29.5L16 15.2L26.5 10.2Z"
        :fill="`url(#gold-${uid})`"
        opacity="0.78"
      />

      <!-- Edge cuts -->
      <path
        d="M16 2.5L26.5 10.2V18.4L16 29.5L5.5 18.4V10.2L16 2.5Z"
        stroke="#E2C48D"
        stroke-opacity="0.32"
        stroke-width="0.6"
        stroke-linejoin="round"
      />
      <path
        d="M5.5 10.2H26.5M16 2.5V29.5M5.5 10.2L16 15.2L26.5 10.2M5.5 18.4L16 15.2L26.5 18.4"
        stroke="#08080A"
        stroke-opacity="0.45"
        stroke-width="0.55"
        stroke-linejoin="round"
      />
      <path
        d="M5.5 10.2H26.5M16 2.5V29.5M5.5 10.2L16 15.2L26.5 10.2"
        stroke="#E2C48D"
        stroke-opacity="0.24"
        stroke-width="0.4"
        stroke-linejoin="round"
      />

      <!-- Hover sheen -->
      <g :clip-path="`url(#clip-${uid})`" class="brand-logo__sheen-layer">
        <rect
          class="brand-logo__sheen"
          x="-16"
          y="0"
          width="16"
          height="32"
          :fill="`url(#sheen-${uid})`"
        />
      </g>
    </svg>
  </span>
</template>

<style scoped>
.brand-logo {
  transition: filter 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.brand-logo:hover {
  filter:
    drop-shadow(0 0 6px rgba(201, 168, 106, 0.35))
    drop-shadow(0 0 14px rgba(226, 196, 141, 0.16));
}

.brand-logo__sheen {
  opacity: 0;
  transform: translateX(0);
}

.brand-logo:hover .brand-logo__sheen {
  animation: brand-logo-sheen 0.95s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
  .brand-logo:hover .brand-logo__sheen {
    animation: none;
  }
}
</style>

<style>
@keyframes brand-logo-sheen {
  0% {
    opacity: 0;
    transform: translateX(0);
  }
  18% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateX(42px);
  }
}

/* Parent `.group` hover (header brand link) */
.group:hover .brand-logo {
  filter:
    drop-shadow(0 0 6px rgba(201, 168, 106, 0.35))
    drop-shadow(0 0 14px rgba(226, 196, 141, 0.16));
}

.group:hover .brand-logo__sheen {
  animation: brand-logo-sheen 0.95s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
  .group:hover .brand-logo__sheen {
    animation: none;
  }
}
</style>
