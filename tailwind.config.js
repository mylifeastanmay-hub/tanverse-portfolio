/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#e5e4e0',
        panel: '#f1f0ec',
        ink: '#1d1d1d',
        orbit: '#bfbebe',
        bloom: '#ffffff',
        yellow: '#facb0e',
        pink: '#f06ba8',
        blue: '#78bae6',
      },
      fontFamily: {
        sans: ['"Ataero Retina OB Edition"', '"Inter"', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        media: '9.5px',
        label: '6.5px',
        capsule: '95.2px',
        'panel-lg': '30.5px',
      },
      spacing: {
        gutter: '19px',
        'chapter': '152px',
      },
    },
  },
  plugins: [],
};
