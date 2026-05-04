import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F5',
        rose: '#D4A5A5',
        sage: '#A8B5A0',
        taupe: '#C4B5A0',
        ink: '#2A2A2A',
        paper: '#F6F2EC',
        night: '#171614'
      },
      fontFamily: {
        heading: ['var(--font-cormorant)'],
        body: ['var(--font-inter)']
      },
      boxShadow: {
        soft: '0 10px 30px rgba(42,42,42,0.08)',
        card: '0 18px 55px rgba(42,42,42,0.08)'
      },
      borderRadius: {
        soft: '28px'
      }
    }
  },
  plugins: []
};

export default config;
