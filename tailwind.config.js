/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        papel: '#f5efe0',
        papel2: '#ebe3cf',
        tinta: '#1b2a41',
        tinta2: '#3a4a63',
        tomate: '#d94f30',
        sol: '#f6d743',
        mar: '#2a7f9e',
        mata: '#2f7d5b',
        rosa: '#e8a5a0',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        body: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        mao: ['Caveat', 'cursive'],
      },
      boxShadow: {
        carimbo: '5px 5px 0 0 #1b2a41',
        carimbo2: '3px 3px 0 0 #1b2a41',
      },
    },
  },
  plugins: [],
}
