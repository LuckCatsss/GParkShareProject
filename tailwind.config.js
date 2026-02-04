/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        ink: {
          900: '#0f172a',
          700: '#334155',
          500: '#64748b',
          300: '#cbd5f5'
        },
        accent: {
          500: '#4f46e5',
          600: '#4338ca'
        }
      },
      boxShadow: {
        soft: '0 12px 32px rgba(15, 23, 42, 0.12)',
        card: '0 6px 18px rgba(15, 23, 42, 0.08)'
      }
    }
  },
  plugins: []
}
