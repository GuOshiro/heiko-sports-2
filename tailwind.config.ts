import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Heiko Sports Design Tokens
        brand: {
          black:   '#080808',
          dark:    '#111111',
          card:    '#161616',
          border:  '#222222',
          mid:     '#333333',
          muted:   '#888888',
          light:   '#cccccc',
          white:   '#f5f5f5',
          red:     '#e0151a',
          'red-dim': '#9b0e12',
          gold:    '#c8a95a',
        },
      },
      fontFamily: {
        head: ['var(--font-bebas)', 'sans-serif'],
        jp:   ['var(--font-noto-jp)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      fontSize: {
        'hero': 'clamp(64px, 8vw, 120px)',
        'display': 'clamp(40px, 5vw, 72px)',
      },
      animation: {
        'marquee':      'marquee 20s linear infinite',
        'marquee-slow': 'marquee 35s linear infinite',
        'fade-up':      'fadeUp 0.6s ease forwards',
        'pulse-dot':    'pulseDot 1.5s infinite',
        'slide-in':     'slideIn 0.4s cubic-bezier(0.25,0.46,0.45,0.94) forwards',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':     { opacity: '0.5', transform: 'scale(1.4)' },
        },
        slideIn: {
          from: { transform: 'translateX(100%)' },
          to:   { transform: 'translateX(0)' },
        },
      },
      transitionTimingFunction: {
        'brand': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
        'grid':  "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}

export default config
