import type React from 'react'
import { cn } from '@/lib/utils'

/**
 * The section index.
 *
 * Every region opens the same way: a two-digit index and a label in the mono
 * voice, sitting on a hairline that runs to the edge of the measure, then the
 * headline under it. The index is what gives a long scrolling page a spine —
 * a reader can tell where they are without reading a word of the copy.
 */
export function SectionHeading({
  index,
  label,
  title,
  standfirst,
  aside,
  className,
  as: Title = 'h2'
}: {
  index?: string
  label: string
  title: React.ReactNode
  standfirst?: React.ReactNode
  aside?: React.ReactNode
  className?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={cn('flex flex-col gap-5', className)}>
      <div className="flex items-center gap-3">
        {index && <span className="eyebrow text-sg-signal">{index}</span>}
        <span className="eyebrow text-sg-muted">{label}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-sg-line" />
      </div>

      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="min-w-0">
          <Title
            className={cn(
              'display text-sg-ink',
              Title === 'h1'
                ? 'text-[clamp(2.5rem,7vw,4.5rem)]'
                : 'text-[clamp(2rem,5vw,3.25rem)]'
            )}
          >
            {title}
          </Title>
          {standfirst && (
            <p className="mt-4 max-w-[58ch] text-[0.9375rem] leading-relaxed text-sg-muted sm:text-base">
              {standfirst}
            </p>
          )}
        </div>

        {aside && <div className="shrink-0">{aside}</div>}
      </div>
    </div>
  )
}
