/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(225, 15%, 95%)',
        'accent': 'hsl(170, 70%, 45%)',
        'border': 'hsl(220, 20%, 80%)',
        'primary': 'hsl(220, 80%, 50%)',
        'surface': 'hsl(225, 15%, 100%)',
        'text-primary': 'hsl(220, 20%, 15%)',
        'text-secondary': 'hsl(220, 20%, 35%)',
        'dark-bg': 'hsl(225, 15%, 8%)',
        'dark-surface': 'hsl(225, 15%, 12%)',
        'dark-border': 'hsl(220, 20%, 20%)',
        'dark-text-primary': 'hsl(225, 15%, 95%)',
        'dark-text-secondary': 'hsl(220, 15%, 70%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'xxl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 20%, 20%, 0.08)',
        'modal': '0 8px 24px hsla(220, 20%, 20%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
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
      },
    },
  },
  plugins: [],
}