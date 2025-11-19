// tailwind.config.js
const plugin = require('tailwindcss/plugin');

module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          700: '#4f46e5'
        }
      },
      spacing: {
        '9': '2.25rem'
      },
      borderRadius: {
        'xl': '1rem'
      },
      boxShadow: {
        'card': '0 10px 30px rgba(2,6,23,0.08)'
      }
    }
  },
  plugins: [
    // custom card utility plugin
    plugin(function({ addComponents, theme }) {
      addComponents({
        '.card-base': {
          padding: theme('spacing.5'),
          borderRadius: theme('borderRadius.xl'),
          boxShadow: theme('boxShadow.card'),
          backgroundColor: theme('colors.white')
        },
        '.card-action': {
          '@apply px-4 py-2 rounded bg-brand-500 text-white hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-300'
        }
      })
    })
  ]
};
