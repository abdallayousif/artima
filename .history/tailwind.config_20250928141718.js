/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: '#3B82F6',
          secondary: '#10B981',
          dark: '#1F2937',
        },
        fontFamily: {
          arabic: ['"Noto Sans Arabic"', 'sans-serif'],
        },
        // 3D Perspective utilities
        perspective: {
          '1000': '1000px',
          '2000': '2000px',
        },
        // 3D Rotate utilities
        rotate: {
          'y-10': 'rotateY(10deg)',
          'y-15': 'rotateY(15deg)',
          'y-20': 'rotateY(20deg)',
          'y-5': 'rotateY(5deg)',
          'y-90': 'rotateY(90deg)',
          'y-180': 'rotateY(180deg)',
        },
        // Backface visibility for 3D cards
        backfaceVisibility: {
          'hidden': 'hidden',
          'visible': 'visible',
        },
        // Transform style for 3D
        transformStyle: {
          'preserve-3d': 'preserve-3d',
          'flat': 'flat',
        },
        // Custom animations
        animation: {
          'float': 'float 6s ease-in-out infinite',
          'float-slow': 'float 8s ease-in-out infinite',
          'float-fast': 'float 4s ease-in-out infinite',
        },
        keyframes: {
          float: {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-10px)' },
          }
        },
        // Line clamp for text truncation
        lineClamp: {
          1: '1',
          2: '2',
          3: '3',
        }
      },
    },
    plugins: [],
  }