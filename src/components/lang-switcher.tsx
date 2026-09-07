'use client'

import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from '@/navigation'
import { type Locale } from '@/i18n'
import { cn } from '@/lib/utils'

/**
 * Both languages stay visible as a segmented pill, with the live one filled.
 * With exactly two options a menu costs a tap and buys nothing.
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
      className={cn(
        'flex items-center rounded-full border border-sg-line-strong p-0.5',
        className
      )}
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
              'mono rounded-full px-2.5 py-1 text-[0.6875rem] leading-none transition-colors',
              active
                ? 'bg-sg-field text-sg-on-signal'
                : 'text-sg-muted hover:text-sg-ink'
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
