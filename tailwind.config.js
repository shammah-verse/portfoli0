/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1a1a1a',
        secondary: '#666666',
        accent: '#0066cc',
        background: '#ffffff',
        lightBg: '#f8f9fa',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
        logo: ['"Cormorant Garamond"', 'serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(240,241,245,0.95) 0%, rgba(226,222,215,0.9) 100%)',
        'hero-gradient-dark': 'linear-gradient(135deg, rgba(20,24,35,0.92) 0%, rgba(35,26,47,0.9) 100%)',
      },
      boxShadow: {
        card: '0 18px 35px rgba(15, 23, 42, 0.15)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(3deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
