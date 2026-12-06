/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        cairo: ['Cairo', 'sans-serif']
      },
      colors: {
        brand: {
          emerald: '#10b981',
          teal: '#06b6d4',
          slate: '#0f172a',
          darkcard: '#1e293b'
        }
      }
    }
  }
};
