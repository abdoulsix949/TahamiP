/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#fd7c57',
          50: '#fff5f2',
          100: '#ffe8e0',
          200: '#ffd0c1',
          300: '#ffb299',
          400: '#ff8c66',
          500: '#fd7c57',
          600: '#f45a32',
          700: '#d94920',
          800: '#b33d1a',
          900: '#8f3318',
        },
        secondary: {
          DEFAULT: '#2d3436',
          50: '#f8f9fa',
          100: '#f1f3f4',
          200: '#e9ecef',
          300: '#dee2e6',
          400: '#636e72',
          500: '#2d3436',
          600: '#2d3436',
          700: '#2d3436',
          800: '#1e1e1e',
          900: '#0a0a0a',
        },
        success: '#00b894',
        warning: '#fdcb6e',
        danger: '#e74c3c',
        info: '#74b9ff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
