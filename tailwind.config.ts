import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  darkMode: ['class', '.tw-dark'],
  prefix: 'tw-',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f1f8ff',
          100: '#e1f0ff',
          200: '#bfe0ff',
          300: '#8cc6ff',
          400: '#59a9ff',
          500: '#2e8cff',
          600: '#1f6fe6',
          700: '#1958b4',
          800: '#164a92',
          900: '#153f78'
        }
      },
      container: { center: true, padding: '1rem' }
    }
  },
  corePlugins: { preflight: false }
}

