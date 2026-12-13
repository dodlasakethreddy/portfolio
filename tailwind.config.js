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
        // Core palette
        navy: {
          950: '#050811',
          900: '#0B0F19',
          800: '#0F1424',
          700: '#131A2E',
          600: '#1A2340',
        },
        slate: {
          950: '#080C14',
        },
        electric: {
          cyan: '#06B6D4',
          'cyan-bright': '#22D3EE',
          'cyan-dim': '#0891B2',
          'cyan-glow': 'rgba(6, 182, 212, 0.4)',
          'cyan-subtle': 'rgba(6, 182, 212, 0.12)',
        },
        neon: {
          indigo: '#6366F1',
          'indigo-bright': '#818CF8',
          'indigo-dim': '#4F46E5',
          'indigo-glow': 'rgba(99, 102, 241, 0.4)',
          'indigo-subtle': 'rgba(99, 102, 241, 0.12)',
        },
        accent: {
          emerald: '#10B981',
          'emerald-glow': 'rgba(16, 185, 129, 0.4)',
          amber: '#F59E0B',
          rose: '#F43F5E',
          violet: '#A78BFA',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
        display: ['Space Grotesk', 'Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'fadeIn': 'fadeIn 0.2s ease-out',
        'slideUp': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.98)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      boxShadow: {
        'cyan-glow': '0 0 20px rgba(6, 182, 212, 0.15), 0 0 60px rgba(6, 182, 212, 0.05)',
        'indigo-glow': '0 0 20px rgba(99, 102, 241, 0.15), 0 0 60px rgba(99, 102, 241, 0.05)',
        'cyan-border': 'inset 0 0 0 1px rgba(6, 182, 212, 0.3)',
        'indigo-border': 'inset 0 0 0 1px rgba(99, 102, 241, 0.3)',
      }
    },
  },
  plugins: [],
}
