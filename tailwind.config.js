/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: { card: '#ffffff' },
      borderRadius: { 'xl': '0.875rem' },
      boxShadow: { subtle: '0 4px 16px rgba(0,0,0,0.06)' }
    },
  },
  plugins: [],
}
