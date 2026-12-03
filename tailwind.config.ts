import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // Dark mode is turned on by adding a `dark` class to <html> (see the theme
  // toggle in app/page.tsx). The actual dark colors live in app/globals.css as
  // one central override block, so no component markup needs `dark:` variants.
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        columbia: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#b9dfff',
          300: '#7cc4ff',
          400: '#36a5ff',
          500: '#0c87f2',
          600: '#006fcf',
          700: '#0058a7',
          800: '#004a8a',
          900: '#003d72',
        },
      },
    },
  },
  plugins: [],
};

export default config;
