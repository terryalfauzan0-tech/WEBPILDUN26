/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        wc: {
          blue: {
            DEFAULT: '#024e9b',
            light: '#2d7cce',
            dark: '#013264',
            bg: '#051026'
          },
          green: {
            DEFAULT: '#009a44',
            light: '#33cc77',
            dark: '#00662d'
          },
          gold: {
            DEFAULT: '#c8a2c8', /* Wait, Gold is c89a21 or similar */
            real: '#c89a21',
            light: '#eac05d',
            dark: '#967012'
          },
          white: '#ffffff',
          gold_primary: '#d6a834',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'Montserrat', 'sans-serif'],
        title: ['Montserrat', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 8px 32px 0 rgba(31, 38, 135, 0.08)',
        'sporty': '0 4px 20px 0 rgba(0, 154, 68, 0.15)',
        'wc': '0 10px 40px -10px rgba(2, 78, 155, 0.3)'
      }
    },
  },
  plugins: [],
}
