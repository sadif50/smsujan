import { cn } from '@/lib/utils'

export interface Stat {
  value: string
  label: string
  note?: string
}

/**
 * The proof strip.
 *
 * Numbers a stranger can check: years, a public App Store rating, headcount
 * mentored. The figure sets at display scale so it survives a phone skim; the
 * note under it says where the number comes from, because an unattributed
 * number on a portfolio is worth nothing.
 */
export function Stats({
  stats,
  className
}: {
  stats: Stat[]
  className?: string
}) {
  return (
    <dl
      className={cn(
        'grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-sg-line bg-sg-line md:grid-cols-4',
        className
      )}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col gap-1 bg-sg-surface p-4 sm:p-5"
        >
          <dd className="display text-[clamp(1.75rem,4vw,2.5rem)] text-sg-signal">
            {stat.value}
          </dd>
          <dt className="text-[0.8125rem] font-medium leading-snug text-sg-ink">
            {stat.label}
          </dt>
          {stat.note && (
            <p className="mono text-[0.6875rem] leading-snug text-sg-muted">
              {stat.note}
            </p>
          )}
        </div>
      ))}
    </dl>
  )
}
