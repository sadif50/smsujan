'use client'

import { useEffect, useState } from 'react'
import { Mosaic, CLOCK } from './mosaic'

/**
 * The service clock, in the timezone the service is transmitted from.
 *
 * A teletext header always carried the time. Here it earns its place twice
 * over: it is the world's own furniture, and a recruiter in another timezone
 * genuinely wants to know what time it is where this person is before they
 * pick up the phone.
 *
 * Renders empty on the server — a clock is unknowable until hydration, and a
 * mismatch would be a hydration error rather than a design flourish.
 */
export function Clock() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    function tick() {
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Asia/Dhaka'
        }).format(new Date())
      )
    }

    tick()
    const id = window.setInterval(tick, 15_000)
    return () => {
      window.clearInterval(id)
    }
  }, [])

  return (
    <span className="inline-flex items-center gap-2 text-tt-data">
      <Mosaic bitmap={CLOCK} className="size-3.5 shrink-0" />
      <span className="tt-tabular text-xs font-bold tracking-[0.08em]">
        {time ?? '--:--'}
      </span>
      <span className="text-cell font-bold uppercase tracking-[0.12em] text-tt-dim">
        GMT+6
      </span>
    </span>
  )
}
