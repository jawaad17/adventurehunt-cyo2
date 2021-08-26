const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import("@types/tailwindcss/tailwind-config").TailwindConfig } */
module.exports = {
  mode: 'jit',
  purge: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Alpaca-Scarlett-Demo', 'sans-serif'],
      },
      colors: {
        red: '#dc3d3d',
        'brand-red': '#dc3d3d',
        'light-gray': '#d3d7e0',
        'medium-gray': '#9da5ad',
        'dark-gray': '#525e6d',
      },
      boxShadow: {
        default: '0 10px 20px rgba(0,0,0,0.05)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/line-clamp'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
