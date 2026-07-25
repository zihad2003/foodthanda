/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0083B0',   // Frost Ocean Blue
          secondary: '#00B4DB', // Glacier Aqua
          highlight: '#00E5FF', // Electric Cyan
          dark: '#0D151C',      // Night Freeze Surface
        },
        slateText: {
          primary: '#1A232A',
          secondary: '#007B99',
          muted: '#5A6B7C',
        },
        iceSurface: {
          base: '#FFFFFF',
          raised: '#F0F6F9',
          muted: '#E1EBF0',
          dark: '#0D151C',
        },
        errorRed: '#D32F2F',
      },
      fontFamily: {
        sans: ['Open Sans', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'frost': '0 4px 20px -2px rgba(0, 180, 219, 0.15)',
        'frost-glow': '0 0 15px rgba(0, 229, 255, 0.4)',
        'frost-card': '0 10px 25px -5px rgba(0, 131, 176, 0.12), 0 0 1px rgba(0, 180, 219, 0.25)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 0.6s ease-in-out 1',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
