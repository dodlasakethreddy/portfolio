/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          elevated: 'var(--bg-elevated)',
          subtle: 'var(--bg-subtle)',
        },
        ink: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        line: {
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
        },
        accent: {
          primary: 'var(--accent-primary)',
          'primary-soft': 'var(--accent-primary-soft)',
          secondary: 'var(--accent-secondary)',
          'secondary-soft': 'var(--accent-secondary-soft)',
          emerald: 'var(--accent-emerald)',
          'emerald-soft': 'var(--accent-emerald-soft)',
          amber: 'var(--accent-amber)',
          rose: 'var(--accent-rose)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        glow: 'var(--shadow-glow)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        maskReveal: {
          '0%': { transform: 'translate3d(0, 100%, 0)', opacity: '0' },
          '100%': { transform: 'translate3d(0, 0, 0)', opacity: '1' },
        },
        fadeSlideUp: {
          '0%': { transform: 'translate3d(0, 16px, 0)', opacity: '0' },
          '100%': { transform: 'translate3d(0, 0, 0)', opacity: '1' },
        },
        modalIn: {
          '0%': { transform: 'scale(0.96) translate3d(0, 8px, 0)', opacity: '0' },
          '100%': { transform: 'scale(1) translate3d(0, 0, 0)', opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'mask-reveal': 'maskReveal var(--duration-reveal) var(--ease-out-expo) both',
        'fade-slide-up': 'fadeSlideUp var(--duration-slow) var(--ease-out-expo) both',
        'modal-in': 'modalIn var(--duration-base) var(--ease-out-expo) both',
      },
    },
  },
  plugins: [],
};
