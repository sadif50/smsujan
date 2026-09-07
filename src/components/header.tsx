'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from 'next-view-transitions'
import { withLocale } from '@/lib/seo'
import { getNavItems, CV_URL } from '@/constants'
import { ModeToggle } from './mode-toggle'
import { LangSwitcher } from './lang-switcher'
import { ActionLink } from './sg/action'
import { cn } from '@/lib/utils'

/**
 * The site header.
 *
 * It floats over the canvas as a single rounded bar and only grows a border
 * and a blur once the page has scrolled — while the hero is still under it,
 * anything opaque would cut the headline in half. On phones the section list
 * collapses into a sheet; the CV, which is the whole point of the site, never
 * collapses into anything.
 */
export function Header() {
  const pathname = usePathname()
  const locale = useLocale()
  const t = useTranslations()
  const navItems = getNavItems(t)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // A route change should never leave the sheet hanging open behind the page.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // `/blog/some-post` still marks the BLOG item as current.
  const current =
    navItems
      .filter((item) => item.url !== '/')
      .find((item) => pathname.startsWith(withLocale(item.url, locale))) ??
    navItems.find((item) => item.url === '/')

  return (
    <header className="sticky top-0 z-50 pt-3">
      <div className="shell">
        <div
          className={cn(
            'flex items-center gap-3 rounded-full border px-3 py-2 transition-colors duration-300 sm:px-4',
            scrolled
              ? 'border-sg-line bg-sg-canvas/80 backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          )}
        >
          <Link
            href={withLocale('/', locale)}
            aria-label={t('header.home')}
            className="display display-latin flex shrink-0 items-center gap-2 text-lg tracking-tight text-sg-ink"
          >
            <span
              aria-hidden="true"
              className="pulse-dot size-2 rounded-full bg-sg-signal"
            />
            SM<span className="text-sg-muted">SUJAN</span>
          </Link>

          <nav
            aria-label={t('header.nav')}
            className="ms-auto hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => {
              const active = item === current
              return (
                <Link
                  key={item.label}
                  href={withLocale(item.url, locale)}
                  aria-label={item.label}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'mono rounded-full px-3 py-1.5 text-xs transition-colors duration-200',
                    active
                      ? 'bg-sg-surface-2 text-sg-ink'
                      : 'text-sg-muted hover:text-sg-ink'
                  )}
                >
                  <span aria-hidden="true" className="me-1.5 text-sg-signal">
                    {item.index}
                  </span>
                  {item.title}
                </Link>
              )
            })}
          </nav>

          <div className="ms-auto flex items-center gap-2 md:ms-0">
            <div className="hidden items-center gap-2 sm:flex">
              <LangSwitcher />
              <ModeToggle />
            </div>

            <ActionLink
              href={CV_URL}
              external
              variant="signal"
              className="hidden px-4 py-2 text-[0.6875rem] sm:inline-flex"
            >
              {t('header.cv')}
            </ActionLink>

            <button
              type="button"
              onClick={() => {
                setOpen((value) => !value)
              }}
              aria-expanded={open}
              aria-controls="site-menu"
              className="flex size-9 items-center justify-center rounded-full border border-sg-line-strong text-sg-ink transition-colors hover:border-sg-signal md:hidden"
            >
              <span className="sr-only">{t('header.menu')}</span>
              <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4">
                {open ? (
                  <path
                    d="M5 5l10 10M15 5L5 15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3 6h14M3 10h14M3 14h14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div
            id="site-menu"
            className="panel mt-2 animate-rise p-3 md:hidden"
          >
            <nav aria-label={t('header.nav')}>
              <ul className="flex flex-col">
                {navItems.map((item) => {
                  const active = item === current
                  return (
                    <li key={item.label}>
                      <Link
                        href={withLocale(item.url, locale)}
                        aria-label={item.label}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-baseline gap-3 rounded-md px-3 py-2.5 text-sm transition-colors',
                          active
                            ? 'bg-sg-surface-2 text-sg-ink'
                            : 'text-sg-muted hover:text-sg-ink'
                        )}
                      >
                        <span className="mono text-[0.6875rem] text-sg-signal">
                          {item.index}
                        </span>
                        {item.title}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-sg-line pt-3">
              <div className="flex items-center gap-2">
                <LangSwitcher />
                <ModeToggle />
              </div>
              <ActionLink
                href={CV_URL}
                external
                variant="signal"
                className="px-4 py-2 text-[0.6875rem]"
              >
                {t('header.cv')}
              </ActionLink>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
