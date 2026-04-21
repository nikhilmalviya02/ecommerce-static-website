/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F0E8',
        dark: '#0F0E0C',
        gold: '#C8A96E',
        'deep-red': '#8B3A3A',
        'dark-2': '#1A1917',
        'gold-light': '#D4B97E',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        mono: ['"DM Mono"', 'monospace'],
        bebas: ['"Bebas Neue"', 'cursive'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'counter-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'toast-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '10%': { opacity: '1', transform: 'translateY(0)' },
          '85%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(20px)' },
        },
        'hero-scale': {
          '0%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        'pulse-line': {
          '0%, 100%': { opacity: '1', width: '60px' },
          '50%': { opacity: '0.4', width: '30px' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'spin-slow': 'spin-slow 12s linear infinite',
        'counter-spin': 'counter-spin 12s linear infinite',
        'fade-up': 'fade-up 0.7s ease forwards',
        'slide-in-right': 'slide-in-right 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'toast-up': 'toast-up 2.5s ease forwards',
        'hero-scale': 'hero-scale 1.8s ease forwards',
        'pulse-line': 'pulse-line 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
