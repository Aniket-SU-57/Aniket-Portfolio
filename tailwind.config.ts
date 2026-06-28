import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './features/**/*.{js,ts,jsx,tsx}',
    './firebase/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: '#111827',
        card: 'rgba(255,255,255,0.03)',
        accent: '#7C3AED',
        accent2: '#3B82F6',
        highlight: '#06B6D4',
      },
      boxShadow: {
        glow: '0 20px 80px rgba(124,58,237,0.15)',
        soft: '0 24px 80px rgba(15,23,42,0.35)',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at top left, rgba(124,58,237,0.16), transparent 30%), radial-gradient(circle at bottom right, rgba(56,189,248,0.12), transparent 24%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.8s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
