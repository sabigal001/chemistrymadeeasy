/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#101521',
        'midnight-soft': '#161C2E',
        'midnight-card': '#1A2136',
        indigo: {
          DEFAULT: '#252D50',
          900: '#1B213B',
          800: '#252D50',
          700: '#313B66',
          600: '#3F4C82',
        },
        violet: {
          DEFAULT: '#7967FF',
          hover: '#6955F5',
          soft: '#EEEBFF',
          muted: '#A69BFF',
        },
        cyan: {
          DEFAULT: '#53D8E8',
          deep: '#1CA9BC',
          soft: '#E8FAFC',
        },
        surface: {
          DEFAULT: '#F7F7FA',
          pure: '#FFFFFF',
          muted: '#EFEFF5',
        },
        slatec: {
          DEFAULT: '#8991A5',
          dark: '#525A6E',
          light: '#B7BDCC',
        },
        success: {
          DEFAULT: '#38B982',
          soft: '#E9F8F1',
        },
        danger: {
          DEFAULT: '#EF6464',
          soft: '#FDECEC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'card': '0 1px 2px rgba(16, 21, 33, 0.04), 0 8px 24px -12px rgba(16, 21, 33, 0.08)',
        'card-hover': '0 4px 12px rgba(16, 21, 33, 0.06), 0 18px 40px -16px rgba(37, 45, 80, 0.16)',
        'violet-glow': '0 10px 30px -10px rgba(121, 103, 255, 0.45)',
        'dark-card': '0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 16px 36px -18px rgba(0, 0, 0, 0.65)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseRing: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-in-right': 'slideInRight 0.32s cubic-bezier(0.16, 1, 0.3, 1) both',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'pulse-ring': 'pulseRing 4s ease-in-out infinite',
        'gradient-shift': 'gradientShift 6s ease infinite',
      },
    },
  },
  plugins: [],
};
