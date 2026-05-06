import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0a0e27',
        'pixel-green': '#39ff14',
        'cyber-yellow': '#ffe000',
        'sky-blue': '#00cfff',
        'coral-red': '#ff4757',
        'dark-overlay': 'rgba(10, 14, 39, 0.8)',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        silkscreen: ['"Silkscreen"', 'cursive'],
      },
      animation: {
        'spin-slow': 'spin 4s linear infinite',
        'drift': 'drift 3s ease-in-out infinite alternate',
        'raindrop': 'raindrop 1s linear infinite',
        'snow-wobble': 'snow-wobble 2s ease-in-out infinite alternate',
        'flicker': 'flicker 2s infinite',
        'bg-scroll': 'bg-scroll 20s linear infinite',
      },
      keyframes: {
        drift: {
          '0%': { transform: 'translateX(-5px)' },
          '100%': { transform: 'translateX(5px)' },
        },
        raindrop: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(20px)', opacity: '0' },
        },
        'snow-wobble': {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(10px, 20px)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
          '52%': { opacity: '1' },
          '54%': { opacity: '0.2' },
          '56%': { opacity: '1' },
        },
        'bg-scroll': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '100px 100px' },
        }
      }
    },
  },
  plugins: [],
}

export default config
