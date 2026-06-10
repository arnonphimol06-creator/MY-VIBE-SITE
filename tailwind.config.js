module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        transparent: 'transparent',
        black: '#000000',
        white: '#ffffff'
      },
      fontFamily: {
        heading: ['Khand', 'sans-serif'],
        sans: ['Switzer', 'sans-serif']
      },
      maxWidth: {
        'content': '1280px'
      }
    }
  },
  plugins: [],
}
