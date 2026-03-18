/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary:  '#F36F21',
        phover:   '#E95420',
        plight:   '#FFF3EB',
        pbg:      '#F5F5F5',
        ptext:    '#333333',
        pmuted:   '#6B7280',
        pborder:  '#E5E7EB',
        pdark:    '#1A1A1A',
      },
    },
  },
  plugins: [],
}
