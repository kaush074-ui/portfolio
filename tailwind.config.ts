import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Fraunces', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg:            '#FAF9F6',
        'bg-2':        '#F0EFEA',
        'bg-3':        '#E7E5DC',
        ink:           '#1A1A1A',
        'ink-2':       '#3A3A3A',
        'ink-3':       '#6E6C66',
        'ink-4':       '#A3A19A',
        line:          'rgba(26,26,26,0.09)',
        'line-strong': 'rgba(26,26,26,0.16)',
        accent:        '#7C5CDB',
        'accent-2':    '#5B3FC4',
        'accent-soft': 'rgba(124,92,219,0.10)',
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
