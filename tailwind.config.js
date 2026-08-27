/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#14100F',
        bgAlt: '#1D1613',
        bgCard: '#211815',
        maroon: '#7C1F2C',
        maroonBright: '#A32B3B',
        gold: '#E3A857',
        goldDim: '#B98A48',
        cream: '#F1E6D2',
        creamDim: '#C9BCA4',
        teal: '#33635C',
        rose: '#B4707A',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Libre Franklin"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      keyframes: {
        chase: {
          '0%, 49%': { background: '#E3A857', boxShadow: '0 0 8px 2px rgba(227,168,87,.9)' },
          '50%, 100%': { background: '#B98A48', boxShadow: '0 0 3px 1px rgba(227,168,87,.25)' },
        },
        grainShift: {
          '0%': { transform: 'translate(0,0)' },
          '25%': { transform: 'translate(-1%,1%)' },
          '50%': { transform: 'translate(1%,-1%)' },
          '75%': { transform: 'translate(-1%,-1%)' },
          '100%': { transform: 'translate(0,0)' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(22px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        reelScroll: {
          from: { transform: 'translate(0,-50%)' },
          to: { transform: 'translate(-400px,-50%)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-6deg)' },
          '50%': { transform: 'rotate(6deg)' },
        },
        punch: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(.88)' },
          '100%': { transform: 'scale(1)' },
        },
        rollScroll: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        spinSlow: {
          to: { transform: 'translateY(-50%) rotate(360deg)' },
        },
      },
      animation: {
        chase: 'chase 1.6s infinite steps(1)',
        grain: 'grainShift 1s steps(4) infinite',
        fadeUp: 'fadeUp .9s ease forwards',
        reelScroll: 'reelScroll 14s linear infinite',
        sway: 'sway 4.5s ease-in-out infinite',
        punch: 'punch .45s ease',
        rollScroll: 'rollScroll 22s linear infinite',
        spinSlow: 'spinSlow 40s linear infinite',
      },
    },
  },
  plugins: [],
}
