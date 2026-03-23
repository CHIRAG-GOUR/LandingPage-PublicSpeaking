/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#000000',
          navy: '#1F3345',
          red: '#B54745',
          gold: '#C78F57',
          sea: '#85ABAB',
          beige: '#F0EDE5',
          white: '#FFFFFF',
          gray: '#F8F9FA'
        }
      },
      fontFamily: {
        heading: ['"Baloo 2"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(31, 51, 69, 0.08)',
        'float': '0 15px 40px rgba(199, 143, 87, 0.15)',
      }
    },
  },
  plugins: [],
}