/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { poppins: ['Poppins', 'sans-serif'] },
      colors: {
        primary: { light: '#3b82f6', dark: '#2563eb' },
        secondary: { light: '#10b981', dark: '#059669' },
        dark: { 800: '#1e293b', 900: '#0f172a' },
      },
    },
  },
  plugins: [],
};