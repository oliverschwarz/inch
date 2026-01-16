/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        scarlet: {
          DEFAULT: '#A6282E',
          light: '#C4474D',
          dark: '#8A2025',
        },
        cream: {
          DEFAULT: '#F6F1E7',
          dark: '#E8E0D0',
        },
        misty: {
          DEFAULT: '#578FAD',
          light: '#7BA9C2',
          dark: '#466F8A',
        },
        desert: {
          DEFAULT: '#CFA763',
          light: '#DBBF8A',
          dark: '#B8924F',
        },
        sage: {
          DEFAULT: '#7A9E7E',
          light: '#9BB89E',
          dark: '#5F7D62',
        },
        plum: {
          DEFAULT: '#8E6C88',
          light: '#A98BA4',
          dark: '#6F5469',
        },
        slate: {
          DEFAULT: '#6B7280',
          light: '#9CA3AF',
          dark: '#4B5563',
        },
      },
    },
  },
  plugins: [],
}
