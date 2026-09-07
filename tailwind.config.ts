import type { Config } from 'tailwindcss'

const config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}'
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },

        /* The world, by the job each token does. */
        sg: {
          canvas: 'hsl(var(--sg-canvas))',
          surface: 'hsl(var(--sg-surface))',
          'surface-2': 'hsl(var(--sg-surface-2))',
          ink: 'hsl(var(--sg-ink))',
          muted: 'hsl(var(--sg-muted))',
          signal: 'hsl(var(--sg-signal))',
          field: 'hsl(var(--sg-signal-field))',
          'on-signal': 'hsl(var(--sg-on-signal))',
          line: 'hsl(var(--sg-line) / var(--sg-line-alpha))',
          'line-strong': 'hsl(var(--sg-line) / var(--sg-line-strong-alpha))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 4px)',
        sm: 'calc(var(--radius) - 8px)'
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' }
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' }
        },
        'sg-rise': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        rise: 'sg-rise 620ms cubic-bezier(0.22, 1, 0.36, 1) both'
      },
      fontFamily: {
        /* Space Grotesk — the headline voice */
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui'],
        /* Inter — everything that is read as a sentence */
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui'],
        /* JetBrains Mono — labels, indices, figures */
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        bangla: ['var(--font-bangla)', 'var(--font-body)', 'sans-serif']
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
} satisfies Config

export default config
