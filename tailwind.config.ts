import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Named after the three fabric traditions
        adire: {
          DEFAULT: '#2B1A82',
          dark: '#1A0E5C',
          light: '#4A3CAA',
          pale: '#EAE7F5',
        },
        ankara: {
          DEFAULT: '#C94E1A',
          light: '#E06A34',
          dark: '#9A3A10',
        },
        gold: {
          DEFAULT: '#D4A020',
          light: '#EDD060',
          dark: '#A07810',
        },
        ivory: '#F8F4EC',
        earth: '#6B3A1F',
        ink: '#1A1410',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
      },
    },
  },
  plugins: [],
}

export default config
