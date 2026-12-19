/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary — Deep Evergreen
        primary: {
          50: '#ECFDF3',
          100: '#D1FADF',
          500: '#065F46',
          600: '#047857',
          700: '#065F46',
          900: '#022C22',
        },
        // Accent — Warm Terracotta
        accent: {
          50: '#FEF7ED',
          100: '#FED7AA',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        },
        // Semantic Status Colors
        available: '#059669',
        availableBg: '#ECFDF5',
        claimed: '#D97706',
        claimedBg: '#FFFBEB',
        urgent: '#E11D48',
        urgentBg: '#FFF1F2',
        delivered: '#475569',
        deliveredBg: '#F1F5F9',
        // Neutral / Surface — Warm Alabaster
        canvas: '#FAFAF9',
        card: '#FFFFFF',
        border: '#E7E5E4',
        borderStrong: '#D6D3D1',
        textPrimary: '#1C1917',
        textSecondary: '#78716C',
        textMuted: '#A8A29E',
        // Winter Atmosphere
        winter: {
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#829AB1',
          500: '#627D98',
          600: '#486581',
          700: '#334E68',
          800: '#243B53',
          900: '#102A43',
        },
        frost: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
        },
      },
      fontFamily: {
        heading: ['Fraunces', 'Georgia', 'Cambria', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'gradient-mesh': 'radial-gradient(ellipse 80% 50% at 50% -20%, var(--tw-gradient-from), transparent), radial-gradient(ellipse 60% 40% at 80% 100%, var(--tw-gradient-via), transparent), radial-gradient(ellipse 40% 30% at 10% 80%, var(--tw-gradient-to), transparent)',
        'gradient-frost': 'linear-gradient(135deg, rgba(248,250,252,0.8) 0%, rgba(226,232,240,0.4) 50%, rgba(203,213,225,0.2) 100%)',
        'gradient-aurora': 'radial-gradient(ellipse at 20% 20%, rgba(6,95,70,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(249,115,22,0.06) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(100,125,152,0.04) 0%, transparent 70%)',
      },
      animation: {
        'float-slow': 'float 20s ease-in-out infinite',
        'float-slower': 'float 30s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(20px, -20px) rotate(2deg)' },
          '50%': { transform: 'translate(-10px, 10px) rotate(-1deg)' },
          '75%': { transform: 'translate(15px, 5px) rotate(1deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    }
  },
  plugins: []
};