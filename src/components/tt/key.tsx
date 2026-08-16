import type React from 'react'
import { Link } from 'next-view-transitions'
import { cn } from '@/lib/utils'

/**
 * A key. Every control in this world is one: a bounded cell that inverts to a
 * solid field when it is pressed or focused, exactly as the board's OK/MORE
 * pair does. There are no rounded buttons here and no fills that are not a
 * state.
 */

type Tone = 'yellow' | 'cyan' | 'white' | 'red' | 'green' | 'magenta'

/**
 * A key's tone drives both its border and its label, so it has to be a
 * text-role colour rather than a field one: pure yellow reads at 19:1 on the
 * broadcast ground but under 2:1 on the page-proof's paper. These tokens
 * already resolve to the pure hue in dark and to its print equivalent in
 * light, so the key inverts to a solid field correctly in both.
 */
const TONE: Record<Tone, string> = {
  yellow: 'text-tt-headline',
  cyan: 'text-tt-data',
  white: 'text-tt-body',
  red: 'text-tt-alert',
  green: 'text-tt-status',
  magenta: 'text-tt-feature'
}

interface BaseProps {
  tone?: Tone
  active?: boolean
  chevron?: boolean
  className?: string
  children: React.ReactNode
}

function Inner({
  chevron,
  children
}: {
  chevron?: boolean
  children: React.ReactNode
}) {
  return (
    <>
      <span className="min-w-0 truncate">{children}</span>
      {chevron && (
        <span aria-hidden="true" className="ms-auto ps-2">
          &gt;
        </span>
      )}
    </>
  )
}

export function KeyLink({
  href,
  external,
  tone = 'white',
  active,
  chevron,
  className,
  children,
  ...rest
}: BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
    href: string
    external?: boolean
  }) {
  const classes = cn('tt-key', TONE[tone], className)

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        data-active={active ? 'true' : undefined}
        {...rest}
      >
        <Inner chevron={chevron}>{children}</Inner>
      </a>
    )
  }

  return (
    <Link
      href={href}
      className={classes}
      data-active={active ? 'true' : undefined}
      {...rest}
    >
      <Inner chevron={chevron}>{children}</Inner>
    </Link>
  )
}

export function KeyButton({
  tone = 'white',
  active,
  chevron,
  className,
  children,
  ...rest
}: BaseProps & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'>) {
  return (
    <button
      type="button"
      className={cn(
        'tt-key disabled:opacity-45 disabled:pointer-events-none',
        TONE[tone],
        className
      )}
      data-active={active ? 'true' : undefined}
      {...rest}
    >
      <Inner chevron={chevron}>{children}</Inner>
    </button>
  )
}
