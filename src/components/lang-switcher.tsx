'use client'

import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from '@/navigation'
import { type Locale } from '@/i18n'
import { cn } from '@/lib/utils'

/**
 * Two keys. Broadcast teletext carried a service in more than one language by
 * switching character set, not by opening a menu — so both languages are
 * visible at once and the live one is the pressed key.
 */
export function LangSwitcher({ className }: { className?: string }) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations()

  function handleLocaleChange(newLocale: Locale): void {
    // Remember the choice so later visits to an unprefixed URL land on the
    // right language, then navigate to that locale's URL.
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`
    router.replace(pathname, { locale: newLocale })
  }

  const options: Array<{ value: Locale; short: string; label: string }> = [
    { value: 'en', short: 'EN', label: t('lang-switcher.options.en') },
    { value: 'bn', short: 'বাং', label: t('lang-switcher.options.bn') }
  ]

  return (
    <div
      className={cn('flex items-center', className)}
      role="group"
      aria-label={t('lang-switcher.label')}
    >
      {options.map((option) => {
        const active = locale === option.value
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            onClick={() => {
              handleLocaleChange(option.value)
            }}
            aria-pressed={active}
            className={cn(
              'flex h-7 min-w-[2.75rem] items-center justify-center border border-tt-rule-strong px-1.5',
              'text-[0.6875rem] font-bold uppercase leading-none tracking-[0.1em] text-tt-data transition-colors',
              '-ms-px first:ms-0',
              'hover:bg-tt-data hover:text-tt-ground',
              active && 'bg-tt-data text-tt-ground'
            )}
          >
            <span aria-hidden="true">{option.short}</span>
            <span className="sr-only">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
