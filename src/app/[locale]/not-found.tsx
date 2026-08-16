import { useTranslations } from 'next-intl'
import { Link } from 'next-view-transitions'
import { getNavItems, PAGES } from '@/constants'
import { Mosaic, SIGNAL } from '@/components/tt/mosaic'

/**
 * Page 404.
 *
 * A teletext receiver asked for a page that is not in the transmission does
 * not show an apology — it reports that it is still searching and leaves the
 * index on screen so you can key somewhere real. So does this: the whole
 * service index is right here, addressed, one key away.
 */
export default function NotFoundPage() {
  const t = useTranslations()
  const navItems = getNavItems(t)

  return (
    <div className="not-found flex flex-col gap-5">
      {/* The status is the region's field bar, not a label above the
 heading; 404 itself is the page address, set as the display. */}
      <div className="tt-panel">
        {/* The address is the h1 below; the bar carries only the status, so
            404 is not printed twice in the same region. */}
        <p className="tt-bar tt-bar-magenta">
          <span className="min-w-0">{t('not-found.status')}</span>
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 p-3 sm:p-4">
          <div className="min-w-0">
            <h1 className="tt-display tt-display-glow tt-page-title text-[clamp(2.5rem,9vw,5rem)] ">
              {t('not-found.title')}
            </h1>
            <p className="mt-2 max-w-[56ch] text-[0.875rem] leading-relaxed text-tt-body">
              {t('not-found.description')}
            </p>
          </div>
          <Mosaic bitmap={SIGNAL} className="size-20 shrink-0 text-tt-alert" />
        </div>
      </div>

      <nav aria-label={t('teletext.index-label')}>
        <ul className="divide-y divide-tt-rule border-y border-tt-rule">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.url}
                className="tt-row group flex items-baseline gap-3 py-2"
              >
                <span className="tt-tabular shrink-0 font-bold text-tt-data">
                  {item.page}
                </span>
                <span className="min-w-0 flex-1 text-tt-body group-hover:bg-tt-body group-hover:text-tt-ground">
                  {item.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 border border-tt-field-yellow bg-tt-field-yellow px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-tt-on-field transition-colors hover:bg-transparent hover:text-tt-headline"
      >
        {t('not-found.button')}
        <span aria-hidden="true">&gt;</span>
      </Link>

      <p className="text-[0.625rem] uppercase tracking-[0.1em] text-tt-dim">
        {t('not-found.hint', { page: PAGES.profile })}
      </p>
    </div>
  )
}
