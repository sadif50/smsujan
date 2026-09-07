import type React from 'react'
import { Link } from 'next-view-transitions'
import { cn } from '@/lib/utils'

/**
 * An action. Three weights only — the lime pill for the one thing a visitor
 * should do on a page, an outlined pill for the alternative, and a bare label
 * for anything that is really just navigation.
 */

type Variant = 'signal' | 'outline' | 'ghost'

const VARIANT: Record<Variant, string> = {
  signal: 'btn-signal',
  outline: 'btn-outline',
  ghost: 'btn-ghost'
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="size-3.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
    >
      <path
        d="M3 8h9M8.5 4l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface CommonProps {
  variant?: Variant
  arrow?: boolean
  className?: string
  children: React.ReactNode
}

export function ActionLink({
  href,
  external,
  variant = 'outline',
  arrow,
  className,
  children,
  ...rest
}: CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
    href: string
    external?: boolean
  }) {
  const classes = cn('btn group', VARIANT[variant], className)
  const inner = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  )

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {inner}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  )
}

export function ActionButton({
  variant = 'outline',
  arrow,
  className,
  children,
  ...rest
}: CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'>) {
  return (
    <button
      type="button"
      className={cn('btn group', VARIANT[variant], className)}
      {...rest}
    >
      {children}
      {arrow && <Arrow />}
    </button>
  )
}
