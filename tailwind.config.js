/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'pink': '#ff69b4',
        'purple': '#9333ea',
        'blue': '#3b82f6',
        'green': '#10b981',
        'yellow': '#f59e0b',
        'red': '#ef4444',
      },
    },
  },
  plugins: [],
}