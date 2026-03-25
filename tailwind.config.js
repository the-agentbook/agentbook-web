/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: '#09090b',
        foreground: '#fafafa',
        card: '#111113',
        primary: '#2563eb',
        accent: '#dc2626',
        muted: '#71717a',
        border: '#1e1e22',
        green: '#22c55e',
      },
    },
  },
  plugins: [],
}
