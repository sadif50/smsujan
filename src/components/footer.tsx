import { Link } from 'next-view-transitions'
import { useLocale, useTranslations } from 'next-intl'
import { data, getNavItems } from '@/constants'
import { withLocale } from '@/lib/seo'
import { Clock } from './tt/clock'
import { Mosaic, SIGNAL } from './tt/mosaic'

/**
 * The status line that closes every page — the strip a teletext service keeps
 * at the foot of the transmission: what is on air, where it comes from, and
 * the time at the source.
 */
export function Footer() {
  const { avatar, links } = data
  const year = new Date().getFullYear()
  const locale = useLocale()
  const t = useTranslations()
  const navItems = getNavItems(t)

  return (
    <footer className="footer mt-10 border-t border-tt-rule-strong">
      <div className="tt-shell py-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-tt-rule pb-4">
          <div className="flex items-center gap-3">
            <Mosaic bitmap={SIGNAL} className="size-4 text-tt-status" />
            <span className="text-cell font-bold uppercase tracking-[0.14em] text-tt-status">
              {t('teletext.on-air')}
            </span>
          </div>
          <Clock />
        </div>

        <nav
          aria-label={t('teletext.index-label')}
          className="flex flex-wrap gap-x-6 gap-y-1 border-b border-tt-rule py-4"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={withLocale(item.url, locale)}
              aria-label={item.label}
              className="tt-row group flex items-baseline gap-2 py-0.5"
            >
              <span className="tt-tabular shrink-0 font-bold text-tt-data">
                {item.page}
              </span>
              <span className="text-tt-body group-hover:bg-tt-body group-hover:text-tt-ground">
                {item.title}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-4">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {links.map((link) => (
              <li key={link.title}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cell font-bold uppercase tracking-[0.12em] text-tt-data hover:bg-tt-data hover:text-tt-ground"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>

          <p className="text-cell uppercase tracking-[0.12em] text-tt-dim">
            © {year} {avatar.name} — {t('footer.copyrights')}
          </p>
        </div>
      </div>
    </footer>
  )
}
