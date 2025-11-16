/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // This path is now correct relative to the project root
    "./src/**/*.{js,jsx,ts,tsx}", // This path is also correct
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}