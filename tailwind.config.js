/** @type {import('tailwindcss').Config} */
// الهوية مأخوذة من بروفايل المكتب: عنابي #491112، ذهبي #b08d57، كريمي #fcfaf5
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        display: ['Amiri', '"IBM Plex Sans Arabic"', 'serif'],
      },
      colors: {
        brand: {
          50: '#fbf6f4', 100: '#f3e6e3', 200: '#e2c6c1', 300: '#c99a93',
          400: '#a3625a', 500: '#5c1a1b', 600: '#491112', 700: '#3d0e0f',
          800: '#310b0c', 900: '#240809',
        },
        gold: {
          50: '#faf6ee', 100: '#f6f0e4', 200: '#ebdfc8', 300: '#d9c39c',
          400: '#c4a676', 500: '#b08d57', 600: '#9a7746', 700: '#7d5f37',
          800: '#5f482a', 900: '#43331e',
        },
        cream: '#fcfaf5',
        sand: '#f6f0e4',
        ink: '#221c1a',
      },
    },
  },
  plugins: [],
};
