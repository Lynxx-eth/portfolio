/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Futuristic neon-on-dark palette. CSS variables let the theme
        // switcher repaint the accent without touching component code.
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-2': 'rgb(var(--accent-2) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgb(var(--accent) / 0.55)',
        'glow-lg': '0 0 80px -20px rgb(var(--accent) / 0.65)',
        glass: '0 8px 32px 0 rgb(0 0 0 / 0.37)',
        // Thick, extruded 3D card shadow (stacked layers fake real depth).
        extrude:
          '0 1px 0 rgb(255 255 255 / 0.08) inset, 0 -2px 0 rgb(0 0 0 / 0.5) inset, 0 24px 50px -24px rgb(0 0 0 / 0.9)',
        'extrude-hover':
          '0 1px 0 rgb(255 255 255 / 0.14) inset, 0 -2px 0 rgb(0 0 0 / 0.55) inset, 0 36px 70px -28px rgb(0 0 0 / 0.95), 0 0 50px -8px rgb(var(--accent) / 0.5)',
        neon: '0 0 5px rgb(var(--accent) / 0.6), 0 0 20px rgb(var(--accent) / 0.45), 0 0 50px rgb(var(--accent) / 0.25)',
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(circle at 50% 0%, rgb(var(--accent) / 0.12), transparent 60%)',
        'mesh':
          'radial-gradient(at 20% 20%, rgb(var(--accent) / 0.18) 0px, transparent 50%), radial-gradient(at 80% 0%, rgb(var(--accent-2) / 0.18) 0px, transparent 50%), radial-gradient(at 80% 80%, rgb(var(--accent) / 0.12) 0px, transparent 50%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(6deg)' },
        },
        levitate: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-16px,30px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.5', filter: 'blur(60px)' },
          '50%': { opacity: '0.9', filter: 'blur(80px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'grid-move': { to: { backgroundPosition: '0 60px, 60px 0' } },
        'cube-spin': {
          '0%': { transform: 'rotateX(-20deg) rotateY(0deg)' },
          '100%': { transform: 'rotateX(-20deg) rotateY(360deg)' },
        },
        'pyramid-spin': {
          '0%': { transform: 'rotateX(15deg) rotateY(0deg)' },
          '100%': { transform: 'rotateX(15deg) rotateY(-360deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        levitate: 'levitate 7s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
        'spin-slower': 'spin-slow 34s linear infinite reverse',
        'glow-pulse': 'glow-pulse 8s ease-in-out infinite',
        scan: 'scan 6s linear infinite',
        'grid-move': 'grid-move 3s linear infinite',
        'cube-spin': 'cube-spin 20s linear infinite',
        'pyramid-spin': 'pyramid-spin 16s linear infinite',
      },
    },
  },
  plugins: [],
}
