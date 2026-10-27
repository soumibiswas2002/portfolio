/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F1E7',
        paper: '#FBF8F2',
        ink: {
          DEFAULT: '#1D2433',
          soft: '#4A5163',
          muted: '#7A7F8C',
        },
        line: '#E3DACA',
        burnt: {
          DEFAULT: '#C4531F',
          dark: '#A3421A',
          tint: '#F4E2D6',
        },
        sage: {
          DEFAULT: '#7F9A7A',
          tint: '#E4EBDF',
        },
        peri: {
          DEFAULT: '#8E99D6',
          tint: '#E5E8F6',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        page: '78rem',
      },
      boxShadow: {
        card: '0 1px 0 rgba(29,36,51,0.04), 0 12px 32px -18px rgba(29,36,51,0.22)',
        lift: '0 1px 0 rgba(29,36,51,0.05), 0 24px 48px -24px rgba(29,36,51,0.3)',
      },
    },
  },
  plugins: [],
};
