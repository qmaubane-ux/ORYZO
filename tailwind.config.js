/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f5f5f4',
          100: '#e7e5e4',
          200: '#d6d3d1',
          300: '#a8a29e',
          400: '#78716c',
          500: '#57534e',
          600: '#44403c',
          700: '#292524',
          800: '#1c1917',
          900: '#121110',
          950: '#0a0908',
        },
        bone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
        },
        accent: {
          DEFAULT: '#c4b89a',
          light: '#e0d8c4',
          dark: '#9c9176',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        ultra: '0.35em',
        mega: '0.5em',
      },
      fontSize: {
        mega: ['clamp(3.5rem, 18vw, 22rem)', { lineHeight: '0.85' }],
        hero: ['clamp(3rem, 14vw, 16rem)', { lineHeight: '0.85' }],
        display: ['clamp(2.5rem, 8vw, 9rem)', { lineHeight: '0.9' }],
        statement: ['clamp(2rem, 6vw, 6rem)', { lineHeight: '0.95' }],
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
