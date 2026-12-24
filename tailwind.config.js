/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      colors: {
        night: {
          DEFAULT: '#07070D',
          2: '#0A0B12',
          3: '#0F1019',
        },
        accent: {
          DEFAULT: '#9DD6FF',
          light: '#C5E6FF',
          dark: '#6FB4E8',
        },
        ember: '#8AB8FF',
        surface: 'rgba(255,255,255,0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(32px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.21, 0.86, 0.36, 1)',
        apple: 'cubic-bezier(0.22, 0.61, 0.21, 1)',
      },
    },
  },
  plugins: [],
}
