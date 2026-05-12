/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dae6ff',
          400: '#6f8cff',
          500: '#4f6bff',
          600: '#3b50e0',
          700: '#2d3eb8',
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #4f6bff 0%, #8b5cf6 50%, #ec4899 100%)',
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] },
    },
  },
  plugins: [],
};
