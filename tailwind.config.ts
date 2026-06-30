import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'am-bg': '#080C14',
        'am-surface': '#0E1420',
        'am-raised': '#141C2E',
        'am-navy': '#1A3660',
        'am-blue': '#2E5EA8',
        'am-orange': '#E85B10',
        'am-orange-h': '#FF6C23',
        'am-orange-g': '#FF8040',
        'am-chrome': '#A8B8CC',
        'am-text': '#EEF3FF',
        'am-muted': '#5E7696',
        'am-subtle': '#3A5070',
        'am-border': '#1A2540',
        'am-border-h': '#2E4070',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-syne)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-navy': 'linear-gradient(135deg, #0B1525 0%, #080C14 100%)',
        'gradient-orange': 'linear-gradient(135deg, #E85B10 0%, #FF8040 100%)',
        'gradient-glow': 'radial-gradient(ellipse 800px 400px at 50% 0%, rgba(26,54,96,0.4) 0%, transparent 70%)',
      },
      animation: {
        'pulse-dot': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
export default config
