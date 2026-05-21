/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  safelist: [
    'bg-hero-gradient', 'bg-card-gradient', 'bg-green-gradient',
    'bg-orange-gradient', 'bg-pink-gradient', 'bg-blue-gradient',
    'bg-teal-gradient', 'bg-sidebar-bg',
    'shadow-card', 'shadow-card-lg', 'shadow-glow', 'shadow-btn', 'shadow-btn-sm',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        violet: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },
      backgroundImage: {
        'hero-gradient':   'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
        'card-gradient':   'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'green-gradient':  'linear-gradient(135deg, #059669 0%, #10b981 100%)',
        'orange-gradient': 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
        'pink-gradient':   'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
        'blue-gradient':   'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
        'teal-gradient':   'linear-gradient(135deg, #14b8a6 0%, #0ea5e9 100%)',
        'sidebar-bg':      'linear-gradient(180deg, #1e1b4b 0%, #2e1065 100%)',
      },
      boxShadow: {
        'card':    '0 1px 3px rgba(0,0,0,.04), 0 4px 16px rgba(0,0,0,.06)',
        'card-lg': '0 4px 6px rgba(0,0,0,.05), 0 10px 40px rgba(0,0,0,.10)',
        'glow':    '0 0 0 3px rgba(99,102,241,.25)',
        'btn':     '0 4px 14px rgba(99,102,241,.40)',
        'btn-sm':  '0 2px 8px rgba(99,102,241,.30)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      animation: {
        'fade-up':    'fadeUp .4s ease both',
        'fade-in':    'fadeIn .3s ease both',
        'slide-in':   'slideIn .3s cubic-bezier(.4,0,.2,1) both',
        'shimmer':    'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeUp:   { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'none' } },
        fadeIn:   { from: { opacity: '0' }, to: { opacity: '1' } },
        slideIn:  { from: { opacity: '0', transform: 'translateX(-12px)' }, to: { opacity: '1', transform: 'none' } },
        shimmer:  { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
};
