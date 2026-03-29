import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        phico: {
          ivory: '#f6f1e9',
          sand: '#d9c8af',
          taupe: '#8e7d6b',
          marine: '#2d4059',
          olive: '#5a6348',
          charcoal: '#1f2329'
        }
      },
      boxShadow: {
        soft: '0 10px 40px rgba(20,20,20,0.08)'
      },
      backgroundImage: {
        hero: 'linear-gradient(to bottom, rgba(10,10,10,0.3), rgba(10,10,10,0.6))'
      }
    }
  },
  plugins: []
};

export default config;
