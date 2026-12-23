/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      colors: {
        brand: {
          bg: '#FFF7F5',
          surface: '#FFFFFF',
          primary: '#E11D48',
          accent: '#F59E0B',
          ink: '#1C1917',
          muted: '#78716C',
          border: '#FECDD3',
        },
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: { float: 'float 4s ease-in-out infinite' },
    },
  },
  plugins: [],
};