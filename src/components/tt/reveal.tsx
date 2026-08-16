'use client'

import { useId, useState } from 'react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'

/**
 * REVEAL.
 *
 * On a real teletext service the concealed answer was already in the
 * transmission — the decoder simply rendered it as blanks until you pressed
 * REVEAL. This is the same thing, exactly: the address is a live `mailto:`
 * link in the markup for anyone using a keyboard or a screen reader, and
 * REVEAL controls only whether the decoder draws it.
 */
export function Reveal({
  children,
  className,
  label
}: {
  children: React.ReactNode
  className?: string
  label?: string
}) {
  const [revealed, setRevealed] = useState(false)
  const t = useTranslations()
  const id = useId()

  return (
    <span className={cn('inline-flex flex-wrap items-center gap-2', className)}>
      <span
        id={id}
        data-revealed={revealed}
        className={cn(
          'transition-colors',
          !revealed && 'bg-tt-data text-transparent [&_*]:text-transparent'
        )}
      >
        {children}
      </span>

      <button
        type="button"
        onClick={() => {
          setRevealed((value) => !value)
        }}
        aria-expanded={revealed}
        aria-controls={id}
        className={cn(
          'shrink-0 border border-tt-field-red px-1.5 py-0.5 text-[0.625rem] font-bold uppercase leading-none tracking-[0.1em] transition-colors',
          revealed
            ? 'bg-tt-field-red text-tt-on-field'
            : 'text-tt-alert hover:bg-tt-field-red hover:text-tt-ground'
        )}
      >
        {revealed ? t('teletext.conceal') : t('teletext.reveal')}
        <span className="sr-only"> {label}</span>
      </button>
    </span>
  )
}
