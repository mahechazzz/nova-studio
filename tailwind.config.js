/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        editorial: {
          dark: '#141413',
          panel: '#1E1E1C',
          border: '#262624',
          text: '#F5F4EF',
          secondary: '#9C9A92',
          accent: '#D97757',
          accentHover: '#C46A4A',
          lightBg: '#FAF9F5',
          lightPanel: '#F0EEE6',
          lightText: '#141413',
          lightBorder: '#E7E5DB',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'typing': 'typing 1s steps(22, end) infinite',
        'confetti': 'confetti 0.6s ease-out forwards',
      },
      keyframes: {
        typing: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        confetti: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(40px) rotate(720deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
