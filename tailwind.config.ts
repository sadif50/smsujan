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

        /* The broadcast eight, by the job each one does. */
        tt: {
          ground: 'hsl(var(--tt-ground))',
          panel: 'hsl(var(--tt-panel))',
          body: 'hsl(var(--tt-body))',
          headline: 'hsl(var(--tt-headline))',
          data: 'hsl(var(--tt-data))',
          status: 'hsl(var(--tt-status))',
          feature: 'hsl(var(--tt-feature))',
          alert: 'hsl(var(--tt-alert))',
          dim: 'hsl(var(--tt-dim))',
          rule: 'hsl(var(--tt-rule) / var(--tt-rule-alpha))',
          'rule-strong': 'hsl(var(--tt-rule) / var(--tt-rule-strong-alpha))',
          nav: 'hsl(var(--tt-nav-field))',
          'nav-fg': 'hsl(var(--tt-nav-fg))',
          'field-yellow': 'hsl(var(--tt-field-yellow))',
          'field-cyan': 'hsl(var(--tt-field-cyan))',
          'field-red': 'hsl(var(--tt-field-red))',
          'field-green': 'hsl(var(--tt-field-green))',
          'field-magenta': 'hsl(var(--tt-field-magenta))',
          'on-field': 'hsl(var(--tt-on-field))',
          'on-field-invert': 'hsl(var(--tt-on-field-invert))'
        }
      },
      borderRadius: {
        lg: '0px',
        md: '0px',
        sm: '0px'
      },
      borderWidth: {
        hair: '1px'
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
        /* the receiver acquiring the page */
        'tt-tune-in': {
          from: { opacity: '0.55', transform: 'translateY(2px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'tt-tune-in': 'tt-tune-in 260ms cubic-bezier(0.16, 1, 0.3, 1) both'
      },
      fontFamily: {
        /* Handjet — glyphs built from cells, the way a teletext row is */
        display: ['var(--font-display)', 'ui-monospace', 'monospace'],
        /* Martian Mono — the UI, data and label voice */
        sans: ['var(--font-mono-ui)', 'ui-monospace', 'monospace'],
        mono: ['var(--font-mono-ui)', 'ui-monospace', 'monospace'],
        /* Geist Mono — long-form reading, where the lattice relaxes */
        prose: ['var(--font-prose)', 'ui-monospace', 'monospace'],
        bangla: ['var(--font-bangla)', 'var(--font-mono-ui)', 'monospace']
      },
      fontSize: {
        cell: ['0.6875rem', { lineHeight: '1.6', letterSpacing: '0.06em' }]
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
} satisfies Config

export default config
