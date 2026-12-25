/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.25rem',
      screens: {
        '2xl': '1320px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          surface: '#CFCFCF',
          dark: '#14181F',
          'dark-elevated': '#1C222D',
          'dark-card': '#191E28',
          cyan: '#4ED5F0',
          coral: '#EF8263',
          pill: '#2B2926',
        },
        border: 'rgba(207, 207, 207, 0.14)',
        input: 'rgba(207, 207, 207, 0.16)',
        ring: '#4ED5F0',
        background: '#14181F',
        foreground: '#F1F3F5',
      },
      borderRadius: {
        lg: '14px',
        md: '10px',
        sm: '8px',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.22s ease-out',
        'accordion-up': 'accordion-up 0.22s ease-out',
      },
    },
  },
  plugins: [],
};
