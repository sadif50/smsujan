import { Link } from 'next-view-transitions'
import { useLocale, useTranslations } from 'next-intl'
import { data, getNavItems, EMAIL } from '@/constants'
import { withLocale } from '@/lib/seo'
import { ActionLink } from './sg/action'

/**
 * The closing panel.
 *
 * A visitor who has read to the bottom of any page is the most likely one to
 * write, so the foot is not a sitemap with a copyright line — it is one more
 * offer of the address, with the section list and the elsewhere links kept
 * secondary beneath it.
 */
export function Footer() {
  const { avatar, links } = data
  const year = new Date().getFullYear()
  const locale = useLocale()
  const t = useTranslations()
  const navItems = getNavItems(t)

  return (
    <footer className="footer mt-24 border-t border-sg-line">
      <div className="shell py-14 sm:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-lg">
            <p className="eyebrow text-sg-signal">{t('footer.eyebrow')}</p>
            <p className="display mt-4 text-[clamp(1.75rem,4.5vw,2.75rem)] text-sg-ink">
              {t('footer.headline')}
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mono mt-5 inline-block break-all text-sm text-sg-signal underline underline-offset-[6px] transition-[text-decoration-thickness] hover:decoration-2"
            >
              {EMAIL}
            </a>
            <div className="mt-6">
              <ActionLink
                href={withLocale('/contact', locale)}
                variant="signal"
                arrow
              >
                {t('footer.cta')}
              </ActionLink>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 md:gap-14">
            <nav aria-label={t('footer.sections')}>
              <h2 className="eyebrow text-sg-muted">{t('footer.sections')}</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={withLocale(item.url, locale)}
                      aria-label={item.label}
                      className="group flex items-baseline gap-3 text-sm text-sg-muted transition-colors hover:text-sg-ink"
                    >
                      <span className="mono text-[0.6875rem] text-sg-signal">
                        {item.index}
                      </span>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="eyebrow text-sg-muted">{t('footer.elsewhere')}</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.title}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-sg-muted transition-colors hover:text-sg-ink"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-sg-line pt-6">
          <p className="mono text-[0.6875rem] text-sg-muted">
            © {year} {avatar.name} — {t('footer.copyrights')}
          </p>
          <p className="mono flex items-center gap-2 text-[0.6875rem] text-sg-muted">
            <span
              aria-hidden="true"
              className="pulse-dot size-1.5 rounded-full bg-sg-signal"
            />
            {t('hero.location')}
          </p>
        </div>
      </div>
    </footer>
  )
}
