/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm neutral ramp — background through foreground
        stone: {
          50: '#fafaf9',
          100: '#f5f4f2',
          200: '#e7e5e0',
          300: '#d4d0c9',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
        },
        // Single restrained accent: burnt sienna / terracotta
        accent: {
          DEFAULT: '#b45309',
          light: '#d97706',
          dark: '#92400e',
        },
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
