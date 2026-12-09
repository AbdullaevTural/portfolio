import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#08080A',
          raised: '#111114',
          line: '#1A1A1E',
          glass: 'rgba(17, 17, 20, 0.58)',
        },
        parchment: {
          DEFAULT: '#F4F2ED',
          muted: '#A39E93',
          soft: '#6E6A63',
        },
        copper: {
          DEFAULT: '#C9A86A',
          deep: '#A88B52',
          glow: '#E2C48D',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        measure: '70ch',
      },
      boxShadow: {
        lift: '0 24px 48px rgba(0, 0, 0, 0.45)',
        glow: '0 0 40px rgba(201, 168, 106, 0.07)',
      },
      transitionDuration: {
        400: '400ms',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      backgroundImage: {
        'gold-hairline':
          'linear-gradient(90deg, transparent, rgba(201, 168, 106, 0.35), transparent)',
      },
    },
  },
  plugins: [],
} satisfies Config
