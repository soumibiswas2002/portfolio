/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F4F0E6',
        paper: '#FBF9F3',
        mist: '#E3E9E1',
        line: '#DDD7C8',
        ink: {
          DEFAULT: '#1A2420',
          soft: '#46524C',
          muted: '#5E6A63',
        },
        evergreen: {
          950: '#0B231D',
          900: '#0F2E26',
          800: '#153D33',
          700: '#1E4D40',
          600: '#2C6352',
        },
        brass: {
          DEFAULT: '#C9A24B',
          light: '#E2C47A',
          dark: '#7D5F1C',
          tint: '#F3EAD3',
        },
        clay: { DEFAULT: '#C26A50', dark: '#A04F37', tint: '#F3E1D9' },
        moss: { DEFAULT: '#6F8F6A', dark: '#4A6746', tint: '#E3EBDF' },
        sky: { DEFAULT: '#7FA0B3', dark: '#45687C', tint: '#E2EBF0' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        hand: ['Caveat', '"Segoe Print"', 'cursive'],
      },
      maxWidth: {
        page: '78rem',
      },
      boxShadow: {
        card: '0 1px 0 rgba(26,36,32,0.04), 0 14px 36px -20px rgba(26,36,32,0.28)',
        lift: '0 1px 0 rgba(26,36,32,0.05), 0 26px 50px -24px rgba(26,36,32,0.35)',
        stack: '0 -18px 40px -24px rgba(15,46,38,0.35)',
      },
    },
  },
  plugins: [],
};
