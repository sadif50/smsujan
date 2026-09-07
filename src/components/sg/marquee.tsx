import { cn } from '@/lib/utils'

/**
 * The stack ticker.
 *
 * A stack list is the least interesting thing on a portfolio to read and the
 * first thing a technical reader looks for, so it runs as a slow edge-to-edge
 * ticker instead of eating a screenful as a chip wall. It pauses on hover and
 * stops entirely under reduced motion, and the full list stays in the DOM for
 * a screen reader.
 */
export function Marquee({
  items,
  label,
  className
}: {
  items: string[]
  label: string
  className?: string
}) {
  // The track is duplicated so the -50% translation loops seamlessly; only
  // the first copy is exposed to assistive technology.
  return (
    <div
      className={cn(
        'marquee edge-fade relative overflow-hidden py-1',
        className
      )}
    >
      <h2 className="sr-only">{label}</h2>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
            className="flex shrink-0 items-center"
          >
            {items.map((item) => (
              <li
                key={`${copy}-${item}`}
                className="mono flex items-center gap-6 whitespace-nowrap px-6 text-sm text-sg-muted"
              >
                {item}
                <span
                  aria-hidden="true"
                  className="size-1 shrink-0 rounded-full bg-sg-signal"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
