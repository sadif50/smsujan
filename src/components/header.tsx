'use client'

import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from 'next-view-transitions'
import { withLocale } from '@/lib/seo'
import { getNavItems, PAGES } from '@/constants'
import { ModeToggle } from './mode-toggle'
import { LangSwitcher } from './lang-switcher'
import { PageNumber } from './tt/page-number'
import { PageJump } from './tt/page-jump'
import { cn } from '@/lib/utils'

/**
 * The service header: masthead row, then the navigation field.
 *
 * The masthead carries the name in the broadcast three-colour treatment and
 * the current page number at the right, the way a teletext page announces its
 * own address. The nav is a solid blue field — blue is 2.4:1 on black, so in
 * this system it is only ever a field, never text — and the page you are on
 * is the key that has inverted.
 */
export function Header() {
  const pathname = usePathname()
  const locale = useLocale()
  const t = useTranslations()
  const navItems = getNavItems(t)

  // `/blog/some-post` still lights the BLOG key.
  const current =
    navItems
      .filter((item) => item.url !== '/')
      .find((item) => pathname.startsWith(withLocale(item.url, locale))) ??
    navItems.find((item) => item.url === '/')

  const activePage = current?.page ?? PAGES.profile
  const activeLabel = current?.title ?? ''

  return (
    <header className="sticky top-0 z-50 bg-tt-ground">
      <div className="tt-shell">
        <div className="flex items-end justify-between gap-4 border-b border-tt-rule-strong py-2.5 sm:py-3">
          <div className="min-w-0">
            <Link
              href={withLocale('/', locale)}
              aria-label={t('header.home')}
              className="tt-display tt-display-latin tt-display-glow block text-[clamp(1.75rem,6vw,3rem)] leading-none"
            >
              <span className="text-tt-headline">S</span>
              <span className="px-[0.12em] text-tt-data">M</span>
              <span className="text-tt-body">SUJAN</span>
            </Link>
            <p className="mt-1 truncate text-cell font-bold uppercase tracking-[0.14em] text-tt-data">
              {t('teletext.service')}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <div className="hidden flex-col items-end gap-1.5 sm:flex">
              <LangSwitcher />
              <ModeToggle />
            </div>

            <div className="text-right">
              <PageNumber
                page={activePage}
                className="block text-[clamp(1.75rem,6vw,3rem)] leading-none text-tt-headline"
              />
              <p className="mt-1 text-cell font-bold uppercase tracking-[0.14em] text-tt-body">
                {activeLabel}
              </p>
            </div>
          </div>
        </div>
      </div>

      <nav
        aria-label={t('header.nav')}
        className="border-b border-tt-rule-strong bg-tt-nav"
      >
        <div className="tt-shell flex items-center justify-between gap-3 py-1.5">
          <ul className="flex min-w-0 items-center gap-x-1 gap-y-1 sm:flex-wrap">
            {navItems.map((item) => {
              const href = withLocale(item.url, locale)
              const active = item.page === activePage

              return (
                <li key={item.label}>
                  <Link
                    href={href}
                    aria-label={item.label}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-baseline gap-1.5 px-1.5 py-1 text-[0.6875rem] font-bold uppercase leading-none tracking-[0.1em] transition-colors sm:px-2',
                      active
                        ? 'bg-tt-field-yellow text-tt-on-field'
                        : 'text-tt-nav-fg hover:bg-tt-nav-fg hover:text-tt-nav',
                    )}
                  >
                    <span className="tt-tabular">{item.page}</span>
                    <span className={cn(!active && 'hidden sm:inline')}>
                      {item.title}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>

          <PageJump className="hidden shrink-0 md:flex" />
        </div>
      </nav>

      {/* Language and theme move under the nav on phones, where the masthead
          has no room for them. */}
      <div className="tt-shell flex items-center justify-end gap-2 border-b border-tt-rule py-1.5 sm:hidden">
        <LangSwitcher />
        <ModeToggle />
      </div>
    </header>
  )
}
