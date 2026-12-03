module.exports = {
  plugins: [],
  test: {
    environment: 'jsdom',
    globals: {
      expect: true
    },
    setupFiles: './src/setupTests.ts'
  }
}
