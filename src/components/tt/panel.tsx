import type React from 'react'
import { cn } from '@/lib/utils'

/**
 * A bounded region with a field header — the board's CONTENT CARD.
 *
 * The header bar is a solid colour field carrying black text, and its hue is
 * the region's role: yellow for a headline region, cyan for data, magenta for
 * a feature. The page number rides at the right of the bar the way a teletext
 * content card carries its own address.
 */

type Field = 'yellow' | 'cyan' | 'magenta' | 'green'

const FIELD: Record<Field, string> = {
  yellow: 'tt-bar-yellow',
  cyan: 'tt-bar-cyan',
  magenta: 'tt-bar-magenta',
  green: 'tt-bar-green'
}

interface PanelProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode
  page?: number | string
  field?: Field
  /** Rendered at the right of the bar instead of a page number. */
  meta?: React.ReactNode
  bodyClassName?: string
  children: React.ReactNode
}

export function Panel({
  title,
  page,
  field = 'cyan',
  meta,
  className,
  bodyClassName,
  children,
  ...rest
}: PanelProps) {
  return (
    <section className={cn('tt-panel', className)} {...rest}>
      {title && (
        <h2 className={cn('tt-bar', FIELD[field])}>
          <span className="min-w-0">{title}</span>
          {meta ??
            (page !== undefined && (
              <span className="tt-display tt-display-latin shrink-0 text-base leading-none sm:text-lg">
                {page}
              </span>
            ))}
        </h2>
      )}
      <div className={cn('p-3 sm:p-4', bodyClassName)}>{children}</div>
    </section>
  )
}

/**
 * A labelled hairline rule — the board's "LIVE NOW" / "TABLES" divider, where
 * the label rides at the left of a rule that runs the full width.
 */
export function RuleLabel({
  children,
  className,
  tone = 'data'
}: {
  children: React.ReactNode
  className?: string
  tone?: 'data' | 'headline' | 'feature' | 'alert'
}) {
  const color = {
    data: 'text-tt-data',
    headline: 'text-tt-headline',
    feature: 'text-tt-feature',
    alert: 'text-tt-alert'
  }[tone]

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span
        className={cn(
          'text-cell font-bold uppercase tracking-[0.14em] shrink-0',
          color
        )}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-tt-rule"
      />
    </div>
  )
}
