import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './contexts/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#060504',
        surface: '#0C0B08',
        elevated: '#141210',
        'border-subtle': 'rgba(255,255,255,0.06)',
        'border-glow': 'rgba(255,255,255,0.12)',
        accent: '#FF9F0A',
        'accent-warm': '#FF6B35',
        'accent-glow': 'rgba(255,159,10,0.20)',
        'text-primary': '#F5F0E8',
        'text-secondary': '#8E8880',
        'text-tertiary': '#52504A',
        success: '#34D399',
        destructive: '#F87171',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'Courier New', 'monospace'],
      },
      fontSize: {
        'xs':   ['11px', { lineHeight: '1.5', letterSpacing: '0.04em' }],
        'sm':   ['13px', { lineHeight: '1.6' }],
        'base': ['15px', { lineHeight: '1.7' }],
        'lg':   ['18px', { lineHeight: '1.5' }],
        'xl':   ['24px', { lineHeight: '1.3', letterSpacing: '-0.02em' }],
        '2xl':  ['36px', { lineHeight: '1.2', letterSpacing: '-0.03em' }],
        '3xl':  ['56px', { lineHeight: '1.05', letterSpacing: '-0.04em' }],
        'hero': ['80px', { lineHeight: '0.95', letterSpacing: '-0.05em' }],
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
        '32': '128px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'glow-accent': '0 0 0 1px var(--accent-primary), 0 0 24px var(--accent-glow), 0 0 48px rgba(255,159,10,0.1)',
        'glow-sm': '0 0 0 3px var(--accent-glow)',
      },
      backgroundImage: {
        'gradient-amber': 'linear-gradient(135deg, #FF9F0A, #FF6B35)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'shimmer': 'shimmer 1.5s ease-in-out infinite',
        'mesh-shift': 'mesh-shift 12s ease-in-out infinite alternate',
        'dash': 'dash 2s linear infinite',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.85)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'mesh-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'dash': {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-custom': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}

export default config
