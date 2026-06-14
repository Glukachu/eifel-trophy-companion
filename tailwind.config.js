/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#17150f',
          soft: '#3a362c',
          mute: '#6b6557',
        },
        paper: {
          DEFAULT: '#f3efe5',
          warm: '#ece6d8',
          deep: '#e2dccb',
        },
        line: 'rgba(23,21,15,0.14)',
        accent: {
          DEFAULT: '#d4242f',
          dark: '#a4141f',
        },
      },
      fontFamily: {
        display: ['"Barlow Semi Condensed"', 'system-ui', 'sans-serif'],
        body: ['Barlow', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightish: '-0.01em',
      },
      maxWidth: {
        app: '480px',
      },
    },
  },
  plugins: [],
}
