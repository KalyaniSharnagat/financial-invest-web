/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      spacing: {
        '1.5': '0.375rem',
        '2.5': '0.625rem',
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
};
