/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'website-black': '#1F2128',
        'website-orange': '#FFCE22',
        'border-gray': '#CDCDCD',
        'light-gray': '#EEEEEE',
      },
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0px 0px 4px rgba(20, 20, 20, 0.1), 0px 8px 15px rgba(20, 20, 20, 0.12)',
      },
    },
  },
  plugins: [],
}
