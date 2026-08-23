/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#FAF7F2',
          subtle: '#F4EFE6',
          muted: '#EFE8DC',
        },
        charcoal: {
          DEFAULT: '#18181B',
          soft: '#27272A',
          muted: '#52525B',
          light: '#71717A',
        },
        champagne: {
          DEFAULT: '#B88B4A',
          hover: '#A07637',
          light: '#F8F3EA',
          border: '#E3D5C0',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.2em',
        mega: '0.3em',
      }
    },
  },
  plugins: [],
}
