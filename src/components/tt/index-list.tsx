import { Link } from 'next-view-transitions'
import { cn } from '@/lib/utils'

export interface IndexRow {
  page: number
  title: string
  href: string
  external?: boolean
  /** A short trailing figure — a rating, a date, a count. */
  note?: string
  tone?: 'data' | 'headline' | 'feature' | 'status'
}

const TONE = {
  data: 'text-tt-data',
  headline: 'text-tt-headline',
  feature: 'text-tt-feature',
  status: 'text-tt-status'
} as const

/**
 * The numbered index — the board's LATEST panel.
 *
 * Every row is addressed by its page number, which is the same number you can
 * key into the header. Nothing here is a card: it is a ruled list of
 * addresses, which is what a magazine index is and what a skimming reader
 * actually wants.
 */
export function IndexList({
  rows,
  className
}: {
  rows: IndexRow[]
  className?: string
}) {
  return (
    <ul className={cn('divide-y divide-tt-rule', className)}>
      {rows.map((row) => {
        const content = (
          <>
            <span
              className={cn(
                'tt-tabular shrink-0 font-bold',
                TONE[row.tone ?? 'data']
              )}
            >
              {row.page}
            </span>
            <span className="min-w-0 flex-1 text-tt-body group-hover:bg-tt-body group-hover:text-tt-ground">
              {row.title}
            </span>
            {row.note && (
              <span className="shrink-0 whitespace-nowrap ps-1 text-[0.6875rem] uppercase tracking-[0.06em] text-tt-dim group-hover:text-tt-body">
                {row.note}
              </span>
            )}
          </>
        )

        const classes =
          'tt-row group flex items-baseline gap-3 py-1.5 transition-colors'

        return (
          <li key={`${row.page}-${row.title}`}>
            {row.external ? (
              <a
                href={row.href}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
              >
                {content}
              </a>
            ) : (
              <Link href={row.href} className={classes}>
                {content}
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}
