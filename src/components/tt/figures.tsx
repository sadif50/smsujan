import { cn } from '@/lib/utils'

export interface Figure {
  value: string
  label: string
  /** The source that makes the figure checkable. */
  note?: string
}

/**
 * The verified figures, set the way a teletext service sets live scores:
 * enormous cyan numerals against a small label, in ruled cells.
 *
 * Every number here is one PRODUCT.md records as real and checkable. Nothing
 * on this row is rounded up, and nothing was invented to fill the fifth cell.
 *
 * `layout="rows"` is the board's TABLES treatment — one figure per ruled row
 * with the numeral flush right — for when the strip has to hold a column
 * rather than a full page width.
 */
export function Figures({
  figures,
  layout = 'strip',
  className
}: {
  figures: Figure[]
  layout?: 'strip' | 'rows'
  className?: string
}) {
  if (layout === 'rows') {
    return (
      <dl className={cn('divide-y divide-tt-rule', className)}>
        {figures.map((figure) => (
          <div
            key={figure.label}
            className="flex items-center justify-between gap-4 py-2"
          >
            <div className="min-w-0">
              <dt className="text-cell font-bold uppercase leading-tight tracking-[0.1em] text-tt-body">
                {figure.label}
              </dt>
              {figure.note && (
                <p className="mt-0.5 text-[0.625rem] uppercase leading-tight tracking-[0.08em] text-tt-dim">
                  {figure.note}
                </p>
              )}
            </div>
            <dd className="tt-display shrink-0 text-[clamp(1.75rem,4vw,2.5rem)] leading-none text-tt-data">
              {figure.value}
            </dd>
          </div>
        ))}
      </dl>
    )
  }

  return (
    <dl
      className={cn(
        'grid grid-cols-2 divide-tt-rule sm:grid-cols-3 lg:grid-cols-5',
        '[&>div]:border-tt-rule',
        className
      )}
    >
      {figures.map((figure) => (
        <div
          key={figure.label}
          className="flex flex-col gap-1 border-b border-r px-3 py-3 last:border-r-0 sm:px-4 lg:border-b-0"
        >
          <dt className="text-cell font-bold uppercase leading-tight tracking-[0.1em] text-tt-body">
            {figure.label}
          </dt>
          <dd className="tt-display text-[clamp(2rem,5vw,3.25rem)] leading-none text-tt-data">
            {figure.value}
          </dd>
          {figure.note && (
            <p className="text-[0.625rem] uppercase leading-tight tracking-[0.08em] text-tt-dim">
              {figure.note}
            </p>
          )}
        </div>
      ))}
    </dl>
  )
}
