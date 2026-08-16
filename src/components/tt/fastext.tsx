'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link } from 'next-view-transitions'
import { withLocale } from '@/lib/seo'
import { CV_URL } from '@/constants'

/**
 * FASTEXT.
 *
 * Four coloured keys pinned to the foot of every page — the one part of a
 * teletext service that never changes, whatever page you are on. That is
 * precisely why the CV lives on the yellow key: the product principle says
 * the CV is one click away from any route on any breakpoint, and this bar is
 * the mechanism, not a slogan.
 *
 * All four colours are used as fields carrying black text, which is the only
 * way this palette clears AA. None of them is ever set as type on the ground.
 */
export function Fastext() {
  const locale = useLocale()
  const t = useTranslations()

  const keys = [
    {
      id: 'red',
      className: 'bg-tt-field-red',
      label: t('teletext.fastext.contact'),
      href: withLocale('/contact', locale),
      external: false
    },
    {
      id: 'green',
      className: 'bg-tt-field-green',
      label: t('teletext.fastext.projects'),
      href: withLocale('/projects', locale),
      external: false
    },
    {
      id: 'yellow',
      className: 'bg-tt-field-yellow',
      label: t('teletext.fastext.cv'),
      href: CV_URL,
      external: true
    },
    {
      id: 'cyan',
      className: 'bg-tt-field-cyan',
      label: t('teletext.fastext.index'),
      href: withLocale('/', locale),
      external: false
    }
  ]

  return (
    <nav
      aria-label={t('teletext.fastext.label')}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-tt-rule-strong bg-tt-ground"
    >
      <ul className="grid grid-cols-4">
        {keys.map((key) => {
          const content = (
            <>
              <span aria-hidden="true" className="text-[0.625rem]">
                &gt;
              </span>
              <span className="truncate">{key.label}</span>
            </>
          )

          const classes =
            'flex h-11 items-center justify-center gap-1.5 px-1 text-[0.625rem] font-bold uppercase leading-none tracking-[0.08em] text-tt-on-field transition-[filter] hover:brightness-110 sm:text-[0.6875rem] sm:tracking-[0.12em] ' +
            key.className

          return (
            <li key={key.id} className="min-w-0">
              {key.external ? (
                <a
                  href={key.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classes}
                >
                  {content}
                </a>
              ) : (
                <Link href={key.href} className={classes}>
                  {content}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
