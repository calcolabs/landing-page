/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cobalt: {
          DEFAULT: '#0052CC',
          deep: '#003580',
          bright: '#2966FF',
        },
        ink: '#0D1117',
        card: '#141B2D',
        elevated: '#1B2331',
        'cat-ai': '#0052CC',
        'cat-web3': '#8B5CF6',
        'cat-web2': '#10B981',
      },
      fontFamily: {
        display: ['Cabinet Grotesk', 'system-ui', 'sans-serif'],
        body: ['Switzer', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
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
        '40': '160px',
        '48': '192px',
      },
      borderRadius: {
        'tiny': '4px',
        'sm': '6px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        'full': '9999px',
      },
      maxWidth: {
        'narrow': '720px',
        'default': '1200px',
        'wide': '1440px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0,0,0,0.3)',
        'md': '0 4px 12px rgba(0,0,0,0.4)',
        'lg': '0 12px 32px rgba(0,0,0,0.5)',
        'xl': '0 24px 64px rgba(0,0,0,0.6)',
        'glow-soft': '0 0 24px rgba(0, 82, 204, 0.30)',
        'glow-medium': '0 0 48px rgba(0, 82, 204, 0.40)',
        'glow-hero': '0 0 120px rgba(0, 82, 204, 0.50)',
      },
      transitionTimingFunction: {
        'expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
