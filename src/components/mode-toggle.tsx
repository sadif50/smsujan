'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { useTranslations } from 'next-intl'
import { Mosaic, SUN, MOON, AUTO } from '@/components/tt/mosaic'
import { cn } from '@/lib/utils'

/**
 * Three keys, not a menu. This service has no dropdowns — a control is a key
 * you press, and the pressed one inverts to a solid field.
 */
export function ModeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const t = useTranslations()
  const [mounted, setMounted] = useState(false)

  // `theme` is unknowable until hydration; render the group unpressed rather
  // than flashing the wrong key as active.
  useEffect(() => {
    setMounted(true)
  }, [])

  const options = [
    { value: 'light', bitmap: SUN, label: t('mode-toggle.light') },
    { value: 'dark', bitmap: MOON, label: t('mode-toggle.dark') },
    { value: 'system', bitmap: AUTO, label: t('mode-toggle.system') }
  ] as const

  return (
    <div
      className={cn('flex items-center', className)}
      role="group"
      aria-label={t('mode-toggle.label')}
    >
      {options.map((option) => {
        const active = mounted && theme === option.value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => {
              setTheme(option.value)
            }}
            aria-pressed={active}
            title={option.label}
            className={cn(
              'flex size-7 items-center justify-center border border-tt-rule-strong text-tt-data transition-colors',
              '-ms-px first:ms-0',
              'hover:bg-tt-data hover:text-tt-ground',
              active && 'bg-tt-data text-tt-ground'
            )}
          >
            <Mosaic bitmap={option.bitmap} className="size-4" />
            <span className="sr-only">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
