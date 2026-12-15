/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        gwd: {
          bg: '#090a0d',
          surface: '#111318',
          elevated: '#171a21',
          panel: '#1d212a',
          line: '#262a34',
          'line-strong': '#373d4c',
          ink: '#f4f1eb',
          muted: '#9ca3b3',
          subtle: '#6b7282',
          accent: '#dce6fe',
          'accent-strong': '#93c5fd',
          emerald: '#34d399',
          amber: '#fbbf24',
          rose: '#fb7185',
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        panel: '0 0 0 1px rgba(255,255,255,0.04), 0 16px 40px -24px rgba(0,0,0,0.85)',
        glow: '0 0 40px -12px rgba(147, 197, 253, 0.25)',
      },
    },
  },
  plugins: [],
};
