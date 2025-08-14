/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7ff',
          100: '#feeeff',
          200: '#fedcfe',
          300: '#fdbffc',
          400: '#fba5f4', // #ffa5f4
          500: '#f97fb0', // #ff7fb0  
          600: '#f65ee9', // #ffa5e9
          700: '#e938cc',
          800: '#c026a3',
          900: '#9d1b7a',
        },
        secondary: {
          50: '#fef7ff',
          100: '#feeeff',
          200: '#fedcfe',
          300: '#fdbffc',
          400: '#fba5f4',
          500: '#f97fb0',
          600: '#f65ee9',
          700: '#e938cc',
          800: '#c026a3',
          900: '#9d1b7a',
        },
        accent: {
          50: '#fff0f9',
          100: '#ffe3f5',
          200: '#ffc6eb',
          300: '#ff99dd',
          400: '#ff5cc7',
          500: '#ff20b1',
          600: '#f007a0',
          700: '#d1007a',
          800: '#a8005f',
          900: '#8a0050',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
}; 