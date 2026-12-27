/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        gold: {
          50: '#fdf9ec',
          100: '#faf0cd',
          200: '#f4e09b',
          300: '#eec964',
          400: '#e9b33c',
          500: '#d99e2b',
          600: '#bc7c20',
          700: '#9c5c1c',
          800: '#80491e',
          900: '#6a3c1d',
        },
      },
    },
  },
  plugins: [],
};
