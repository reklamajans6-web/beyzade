/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pearl: {
          50: '#FFFFFF',
          100: '#FAF8F5',
          200: '#F5EFE6',
          300: '#EBE0D0',
          400: '#DDD0BC',
        },
        gold: {
          50: '#FDFBF7',
          100: '#FBF5E6',
          200: '#F3E4C0',
          300: '#E5CC8D',
          400: '#D4AF37',
          500: '#C59A45',
          600: '#A87C26',
          700: '#8A6208',
          800: '#6B4A05',
          900: '#4D3402',
        },
        champagne: {
          light: '#FFFDF9',
          DEFAULT: '#F5ECE1',
          dark: '#DFCDB8',
        },
        luxury: {
          dark: '#1E293B',
          card: '#FFFFFF',
          border: '#E8DBC9',
          muted: '#64748B'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #8A6208 100%)',
        'light-pearl': 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F5 50%, #F5EFE6 100%)',
        'cream-gradient': 'linear-gradient(135deg, #FAF8F5 0%, #F3EDE2 100%)',
      },
      boxShadow: {
        'gold-glow': '0 4px 20px rgba(212, 175, 55, 0.25)',
        'gold-glow-lg': '0 10px 35px rgba(212, 175, 55, 0.28)',
        'luxury-card': '0 10px 30px -5px rgba(138, 98, 8, 0.08)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
