/** @type {import('tailwindcss').Config} */
const typography = require('@tailwindcss/typography');

module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',      // Deep navy
        secondary: '#1e293b',    // Slate
        accent: '#2563eb',       // Professional blue
        success: '#10b981',      // Green
        warning: '#f59e0b',      // Amber
        error: '#ef4444',        // Red
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        'xl': '20px',
      },
      transform: {
        'preserve-3d': 'preserve-3d',
      },
      perspective: {
        '1000': '1000px',
      },
    },
  },
  plugins: [typography],
};