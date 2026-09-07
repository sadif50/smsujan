import { useTranslations } from 'next-intl'
import { Link } from 'next-view-transitions'
import { getNavItems } from '@/constants'
import { ActionLink } from '@/components/sg/action'

/**
 * 404.
 *
 * A dead end is a navigation problem, not an apology, so the whole section
 * list stays on screen one click away rather than being replaced by a
 * sad-face illustration and a single "go home" button.
 */
export default function NotFoundPage() {
  const t = useTranslations()
  const navItems = getNavItems(t)

  return (
    <div className="not-found flex flex-col gap-12">
      <div className="flex flex-col gap-6">
        <p className="eyebrow text-sg-signal">{t('not-found.status')}</p>
        <h1 className="display text-[clamp(4rem,16vw,10rem)] leading-none text-sg-ink">
          404
        </h1>
        <p className="max-w-[52ch] text-base leading-relaxed text-sg-muted">
          {t('not-found.description')}
        </p>
        <div>
          <ActionLink href="/" variant="signal" arrow>
            {t('not-found.button')}
          </ActionLink>
        </div>
      </div>

      <nav aria-label={t('footer.sections')}>
        <h2 className="eyebrow text-sg-muted">{t('footer.sections')}</h2>
        <ul className="mt-5 grid gap-px overflow-hidden rounded-lg border border-sg-line bg-sg-line sm:grid-cols-2">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.url}
                className="group flex items-baseline gap-4 bg-sg-surface px-5 py-4 transition-colors hover:bg-sg-surface-2"
              >
                <span className="mono text-[0.6875rem] text-sg-signal">
                  {item.index}
                </span>
                <span className="text-[0.9375rem] text-sg-muted transition-colors group-hover:text-sg-ink">
                  {item.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
