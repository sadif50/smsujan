import { useTranslations } from 'next-intl'
import { ContactForm } from '@/components/contact/form'
import { Panel } from '@/components/tt/panel'
import { Reveal } from '@/components/tt/reveal'
import { Mosaic, ENVELOPE } from '@/components/tt/mosaic'
import { data, EMAIL, PAGES } from '@/constants'

/**
 * Page 500 — contact.
 *
 * Two routes are offered side by side and neither is buried: the form for
 * anyone who wants to write from here, and the address itself for a recruiter
 * who would rather use their own mail client, concealed behind REVEAL the way
 * teletext concealed an answer it had already transmitted.
 */
export function Contact() {
  const t = useTranslations()
  const { links } = data

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-tt-rule-strong pb-4">
        <div>
          <h1 className="tt-display tt-display-glow tt-page-title text-[clamp(2.5rem,7.5vw,4.5rem)] ">
            {t('contact.title')}
          </h1>
          <p className="mt-2 max-w-[56ch] text-[0.8125rem] leading-relaxed text-tt-body">
            {t('contact.description')}
          </p>
        </div>
        <Mosaic
          bitmap={ENVELOPE}
          className="hidden size-16 shrink-0 text-tt-data sm:block"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Panel
          title={t('contact.form.title')}
          page={PAGES.contact}
          field="yellow"
          className="lg:col-span-7"
        >
          <ContactForm />
        </Panel>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <Panel title={t('contact.direct')} field="cyan">
            <p className="mb-3 text-[0.8125rem] leading-relaxed text-tt-body">
              {t('contact.direct-note')}
            </p>
            <Reveal label={t('teletext.email-label')}>
              <a
                href={`mailto:${EMAIL}`}
                className="tt-row break-all font-bold text-tt-body underline underline-offset-4"
              >
                {EMAIL}
              </a>
            </Reveal>
          </Panel>

          <Panel title={t('hero.reach')} field="magenta">
            <ul className="flex flex-col gap-1.5">
              {links.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tt-row group flex items-baseline gap-3 py-0.5"
                  >
                    <span aria-hidden="true" className="text-tt-data">
                      &gt;
                    </span>
                    <span className="text-tt-body group-hover:bg-tt-body group-hover:text-tt-ground">
                      {link.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Panel>

          <div className="flex items-center gap-3 border border-tt-field-green px-3 py-3">
            <span className="size-2 shrink-0 bg-tt-status" aria-hidden="true" />
            <p className="text-[0.6875rem] uppercase leading-tight tracking-[0.08em] text-tt-status">
              {t('contact.availability')}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
