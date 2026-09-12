/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // Additional custom greens if needed
        'light-green': '#e6fffa',
        'medium-green': '#38a169',
      }
    }
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        tkea: {
          'primary': '#16a34a',           // green
          'primary-focus': '#15803d',
          'primary-content': '#ffffff',
          'secondary': '#d1fae5',         // light green background
          'secondary-focus': '#a7f3d0',
          'secondary-content': '#065f46',
          'accent': '#22c55e',            // brighter green
          'accent-focus': '#16a34a',
          'accent-content': '#ffffff',
          'neutral': '#f0fdf4',           // very light greenish
          'base-100': '#ffffff',          // white backgrounds
          'base-200': '#f9fafb',          // off-white
          'base-300': '#d1fae5',          // light
          'info': '#3abff8',
          'success': '#36d399',
          'warning': '#fbbd23',
          'error': '#f87272',
        }
      },
      'light', // keep default light theme available
    ]
  }
};