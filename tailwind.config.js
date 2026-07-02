/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base:    '#0F1923',
        surface: '#1A2535',
        border:  '#2A3A50',
        muted:   '#8BA0B8',
        gold:    '#D4A827',
        goldlt:  '#F0C84A',
        text:    '#F0F4F8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}