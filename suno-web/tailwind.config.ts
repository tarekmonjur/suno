import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    './index.html',
  ],
  prefix: '',
  theme: {
    screens: {
      xs: { min: '320px', max: '479px' },
      sm: { min: '480px', max: '767px' },
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1540px',
      '3xl': '1640px',
      '4xl': '1900px',
    },
    container: {
      center: true,
      padding: '2rem',
      screens: {
        xs: '380px',
        sm: '480px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1540px',
        '3xl': '1640px',
        '4xl': '1900px',
      },
    },
    extend: {
      width: {
        'big-wid': '72px',
        '8px': '8px',
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        'custom-blue': '#24AFD4',
        'custom-purple': '#3E41F1',
        'custom-pink': '#E2335E',
        'write-1': '#E2335E',
        'write-2': '#FF99B2',
        'author-1': '#0066FF',
        'author-2': '#0400BB',
        'main-color': '#000000',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        '4xl': '2rem',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      scrollbar: {
        width: '8px',
        thumb: {
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          borderRadius: '2rem',
        },
        track: {
          backgroundColor: 'rgba(0, 0, 0, 0.1)',
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
