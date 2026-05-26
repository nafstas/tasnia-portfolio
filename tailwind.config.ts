/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cyan:   '#26FFA0',
        violet: '#46237A',
        purple: '#6F41C2',
        soft:   '#9B76E3',
        ink:    '#0F0A1E',
        cream:  '#F7F5F2',
      },
      fontFamily: {
        sans:    ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        mono:    ['DM Mono', 'monospace'],
      },
      fontSize: {
        'hero':  ['clamp(4.5rem, 10vw, 8rem)', { lineHeight: '0.92', fontWeight: '800' }],
        'h2':    ['clamp(2.2rem, 5vw, 3.5rem)', { lineHeight: '1.1', fontWeight: '800' }],
        'h3':    ['clamp(1.4rem, 3vw, 1.8rem)', { lineHeight: '1.2', fontWeight: '700' }],
      },
      boxShadow: {
        'card': '0 4px 24px rgba(70,35,122,0.08)',
        'card-hover': '0 20px 60px rgba(70,35,122,0.14)',
        'cyan': '0 8px 32px rgba(38,255,160,0.25)',
      },
    },
  },
  plugins: [],
}
