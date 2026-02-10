/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Noto Sans KR', 'sans-serif'],
      },
      colors: {
        brand: {
          cosmos: '#4E070C',
          sinopia: '#D22701',
          orange: '#FF670E',
          almond: '#FDE4CE',
          lime: '#AAD15F',
        },
      },
    },
  },
  plugins: [],
}
