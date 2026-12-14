import { palette } from './src/lib/palette.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: palette,
      fontFamily: {
        display: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        hand: ['Caveat', '"Segoe Print"', 'cursive'],
      },
      maxWidth: {
        page: '80rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(13,16,32,0.04), 0 12px 32px -18px rgba(13,16,32,0.22)',
        lift: '0 2px 4px rgba(13,16,32,0.04), 0 32px 64px -30px rgba(13,16,32,0.38)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(2rem, -1.5rem, 0)' },
        },
      },
      animation: {
        drift: 'drift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
