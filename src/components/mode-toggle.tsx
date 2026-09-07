'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'

/**
 * A two-state switch, not a three-item menu.
 *
 * `system` is still the default the site boots into; pressing the switch just
 * commits to whichever rendition is not currently showing. That keeps the
 * control to one tap and one target instead of a dropdown nobody opens.
 */
export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const t = useTranslations()
  const [mounted, setMounted] = useState(false)

  // The resolved theme is unknowable until hydration; render the neutral
  // state rather than flashing the wrong icon.
  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && resolvedTheme === 'dark'
  const nextLabel = isDark ? t('mode-toggle.light') : t('mode-toggle.dark')

  return (
    <button
      type="button"
      onClick={() => {
        setTheme(isDark ? 'light' : 'dark')
      }}
      title={nextLabel}
      className={cn(
        'flex size-9 items-center justify-center rounded-full border border-sg-line-strong text-sg-muted transition-colors hover:border-sg-signal hover:text-sg-signal',
        className
      )}
    >
      <span className="sr-only">
        {t('mode-toggle.label')}: {nextLabel}
      </span>
      <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4">
        {isDark ? (
          <>
            <circle
              cx="10"
              cy="10"
              r="3.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M10 1.8v2.1M10 16.1v2.1M18.2 10h-2.1M3.9 10H1.8M15.8 4.2l-1.5 1.5M5.7 14.3l-1.5 1.5M15.8 15.8l-1.5-1.5M5.7 5.7L4.2 4.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </>
        ) : (
          <path
            d="M16.5 12.4A7 7 0 0 1 7.6 3.5a7 7 0 1 0 8.9 8.9z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  )
}
