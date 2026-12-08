/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // every colour comes from a CSS variable in src/styles/tokens.css,
      // so a palette change is one file and nothing else
      colors: {
        bg: 'hsl(var(--bg) / <alpha-value>)',
        surface: 'hsl(var(--surface) / <alpha-value>)',
        line: 'hsl(var(--line) / <alpha-value>)',
        ink: 'hsl(var(--ink) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)',
        brand: 'hsl(var(--brand) / <alpha-value>)',
        brandDeep: 'hsl(var(--brand-deep) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Barlow Semi Condensed', 'system-ui', 'sans-serif'],
        display: ['Oswald', 'system-ui', 'sans-serif'],
      },
      maxWidth: { shell: '1240px' },
      keyframes: {
        // the gallery strip. half the distance, because the photos are listed twice
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        // the slow push into a picture while the strip holds on it
        creep: { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.07)' } },
      },
      animation: {
        marquee: 'marquee 48s linear infinite',
        creep: 'creep 2.6s ease-out infinite alternate',
      },
    },
  },
  plugins: [],
}
