import type { Config } from 'tailwindcss'

// Design tokens for "The Quiet Edition". Change colors here, nowhere else.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: '#FAF6EF', deep: '#F3ECE1' },
        ink: '#2E2A28',
        taupe: '#7A6F66',
        wine: '#6B1F2E',
        rose: '#C9A0A0',
        rule: '#DDD2C4',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: { rise: 'rise 800ms cubic-bezier(0.2, 0.7, 0.2, 1) both' },
    },
  },
  plugins: [],
} satisfies Config
