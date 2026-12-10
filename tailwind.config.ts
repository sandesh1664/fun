import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0d0616',
        plum: '#1a0b26',
        orchid: '#2a1440',
        blush: '#f6c9d5',
        rosegold: '#e3b3a6',
        lavender: '#cbb9ec',
        pearl: '#fdf7f4',
        champagne: '#f0dcb4',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      letterSpacing: { widest2: '0.42em' },
      transitionTimingFunction: { silk: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
} satisfies Config
