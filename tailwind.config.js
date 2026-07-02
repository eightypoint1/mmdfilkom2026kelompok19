/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        instansi: {
          blue: {
            DEFAULT: '#0b3a6f',
            dark: '#082a51',
            light: '#1c5aa3',
          },
          merah: '#c8102e',
          putih: '#ffffff',
        },
      },
      maxWidth: {
        container: '72rem',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
