import { useTranslations } from 'next-intl'
import { ContactForm } from '@/components/contact/form'
import { SectionHeading } from '@/components/sg/section-heading'
import { data, EMAIL, CV_URL } from '@/constants'

/**
 * The contact page.
 *
 * Two routes, neither buried: the form for anyone who wants to write from
 * here, and the address in plain text for a recruiter who would rather use
 * their own mail client. Concealing the address behind a click only ever
 * costs a real reader a step; it does not stop a scraper.
 */
export function Contact() {
  const t = useTranslations()
  const { links } = data

  return (
    <>
      <SectionHeading
        as="h1"
        index="05"
        label={t('header.contact.title')}
        title={t('contact.title')}
        standfirst={t('contact.description')}
      />

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="panel p-6 sm:p-8 lg:col-span-7">
          <h2 className="display text-xl text-sg-ink">
            {t('contact.form.title')}
          </h2>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-sg-muted">
            {t('contact.form.card-description')}
          </p>
          <div className="mt-7">
            <ContactForm />
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="panel p-6 sm:p-8">
            <h2 className="eyebrow text-sg-muted">{t('contact.direct')}</h2>
            <a
              href={`mailto:${EMAIL}`}
              className="mono mt-4 block break-all text-base text-sg-signal underline underline-offset-[6px] transition-[text-decoration-thickness] hover:decoration-2"
            >
              {EMAIL}
            </a>
            <p className="mt-4 text-[0.875rem] leading-relaxed text-sg-muted">
              {t('contact.direct-note')}
            </p>

            <dl className="mt-6 flex flex-col gap-3 border-t border-sg-line pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="mono text-[0.6875rem] uppercase tracking-[0.14em] text-sg-muted">
                  {t('contact.based')}
                </dt>
                <dd className="text-[0.875rem] text-sg-ink">{t('hero.location')}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="mono text-[0.6875rem] uppercase tracking-[0.14em] text-sg-muted">
                  {t('contact.cv-label')}
                </dt>
                <dd className="text-[0.875rem]">
                  <a
                    href={CV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sg-signal underline underline-offset-4"
                  >
                    {t('hero.cv.action')}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="panel p-6 sm:p-8">
            <h2 className="eyebrow text-sg-muted">{t('hero.reach')}</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 text-[0.9375rem] text-sg-muted transition-colors hover:text-sg-ink"
                  >
                    {link.title}
                    <span
                      aria-hidden="true"
                      className="mono text-sg-signal opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="chip chip-signal chip-wrap items-start">
            <span
              aria-hidden="true"
              className="pulse-dot mt-[0.45em] size-1.5 shrink-0 rounded-full bg-current"
            />
            {t('contact.availability')}
          </p>
        </div>
      </div>
    </>
  )
}
