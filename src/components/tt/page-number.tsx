'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * The header's page counter.
 *
 * A teletext receiver does not simply display the page you asked for — it
 * cycles through numbers while it waits for that page to come round on the
 * transmission, then settles. That acquisition is this build's one authored
 * moment, and it is over in well under a second. Reduced motion skips it
 * entirely and the real number is what server-renders, so the page is never
 * wrong for a reader without JavaScript.
 */
export function PageNumber({
  page,
  className
}: {
  page: number
  className?: string
}) {
  const [shown, setShown] = useState(page)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setShown(page)
      return
    }

    let frame = 0
    const total = 7

    const id = window.setInterval(() => {
      frame += 1
      if (frame >= total) {
        window.clearInterval(id)
        setShown(page)
        return
      }
      setShown(100 + Math.floor(Math.random() * 800))
    }, 55)

    return () => {
      window.clearInterval(id)
    }
  }, [page])

  return (
    <span
      className={cn('tt-display tt-display-latin tabular-nums', className)}
      // The settled number is the truth; the cycling frames are decoration.
      aria-label={String(page)}
    >
      <span aria-hidden="true">{String(shown).padStart(3, '0')}</span>
    </span>
  )
}
