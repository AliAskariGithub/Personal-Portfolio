import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A',
        surface: '#111111',
        accent: '#FF492D',
        'accent-soft': '#FF6B52',
        gray: '#9A9A9A',
        'dark-gray': '#6A6B6E',
        'soft-gray': 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-inter)', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        label: ['var(--font-label)', 'var(--font-inter)', 'sans-serif'],
      },
      screens: {
        xs: '480px',
      },
      maxWidth: {
        content: '1140px',
      },
      boxShadow: {
        card: '0px 18px 50px -24px rgba(255, 73, 45, 0.45)',
        profile: '0px 30px 80px -46px rgba(255, 73, 45, 0.35)',
      },
    },
  },
  plugins: [],
};
export default config;
