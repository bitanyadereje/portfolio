import type { Config } from 'tailwindcss'

// "Rosewater & Wine" design system.
// Every color, gradient, shadow and radius is a CSS variable defined once in src/index.css (:root).
// Tailwind names below only point at those variables, so the palette can change in one place.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: token('bg'), deep: token('bg-secondary'), card: token('surface') }, // backgrounds
        blush: token('blush'), // soft fills, selection
        rose: token('rose'), // muted rose: decorative, and the accent on the dark band
        accent: { DEFAULT: token('accent'), deep: token('accent-strong') }, // dusty wine
        ink: token('text'), // deep plum: text, and the dark Contact band
        muted: token('text-muted'), // secondary text
        line: token('border'), // borders and dividers
        sage: { DEFAULT: token('success'), deep: token('success-strong') }, // success / availability
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'], // headings
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'], // body, buttons, labels
      },
      borderRadius: {
        chip: 'var(--radius-chip)', // 8px: tags, small controls
        control: 'var(--radius-control)', // 10px: buttons, inputs, tabs
        card: 'var(--radius-card)', // 14px: cards and panels
      },
      boxShadow: {
        soft: 'var(--shadow-sm)',
        lift: 'var(--shadow-md)',
      },
      backgroundImage: {
        'gradient-primary': 'var(--gradient-primary)',
        'gradient-secondary': 'var(--gradient-secondary)',
      },
      transitionTimingFunction: {
        smooth: 'var(--ease)',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        letter: {
          from: { transform: 'translateY(105%)' },
          to: { transform: 'translateY(0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        ping: { '75%, 100%': { transform: 'scale(2.4)', opacity: '0' } },
        scrollcue: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
      },
      animation: {
        rise: 'rise 900ms cubic-bezier(0.2, 0.7, 0.2, 1) both',
        letter: 'letter 1000ms cubic-bezier(0.2, 0.8, 0.2, 1) both',
        marquee: 'marquee 50s linear infinite',
        ping: 'ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite',
        scrollcue: 'scrollcue 2.2s cubic-bezier(0.6, 0, 0.3, 1) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
