module.exports = {
  purge: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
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
  variants: {
    extend: {},
  },
  plugins: [],
}