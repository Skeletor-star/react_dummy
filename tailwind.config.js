/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',   // ← enables dark: variants, toggled by adding 'dark' to <html>
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#5B2DA8',   // EmblemHealth purple
          light:   '#7B4FC8',
          dark:    '#3E1D75',
          50:      '#f3effb',
          100:     '#e4d9f5',
          200:     '#c9b3eb',
        },
        sql: {
          DEFAULT: '#d97706',   // amber — Generate SQL button
          light:   '#fef3c7',
        },
        surface: '#f5f4f8',     // page background
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      keyframes: {
        fadeIn:    { from: { opacity: 0 }, to: { opacity: 1 } },
        slideDown: { from: { opacity: 0, transform: 'translateY(-6px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: {
        'fade-in':    'fadeIn 0.15s ease',
        'slide-down': 'slideDown 0.2s ease',
      },
    },
  },
  plugins: [],
}
