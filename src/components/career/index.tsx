import { useTranslations } from 'next-intl'
import { CareerItem } from './item'
import { SectionHeading } from '../sg/section-heading'
import { ActionLink } from '../sg/action'
import { CV_URL } from '@/constants'
import type { CareerProps } from '@/types'

interface Education {
  qualification: string
  institution: string
  note?: string
}

/**
 * The career page.
 *
 * Employers run as a single vertical timeline rather than as a card grid: a
 * reader comparing four roles wants dates in one column at a fixed position,
 * and a grid scatters them. The rail on the left is what makes the sequence
 * legible at a glance.
 */
export function Career() {
  const t = useTranslations('career')
  const tt = useTranslations()
  const companies: CareerProps[] = t.raw('companies')
  const education: Education[] = t.raw('education.items')

  return (
    <>
      <SectionHeading
        as="h1"
        index="02"
        label={tt('header.career.title')}
        title={t('title')}
        standfirst={t('standfirst')}
        aside={
          <ActionLink href={CV_URL} external variant="signal" arrow>
            {tt('hero.cta.cv')}
          </ActionLink>
        }
      />

      <ol className="flex flex-col">
        {companies.map((company, index) => (
          <li key={company.company} className="relative flex gap-5 sm:gap-8">
            {/* The rail: a dot per employer on a hairline that runs the full
                height of the list, stopping at the last entry. */}
            <div
              aria-hidden="true"
              className="relative flex w-3 shrink-0 justify-center pt-2"
            >
              <span
                className={
                  index === 0
                    ? 'z-10 size-3 rounded-full bg-sg-signal'
                    : 'z-10 size-3 rounded-full border border-sg-line-strong bg-sg-canvas'
                }
              />
              {index < companies.length - 1 && (
                <span className="absolute inset-y-0 top-3 w-px bg-sg-line" />
              )}
            </div>

            <div
              className={
                index === companies.length - 1
                  ? 'min-w-0 flex-1'
                  : 'min-w-0 flex-1 pb-16'
              }
            >
              <CareerItem {...company} current={index === 0} />
            </div>
          </li>
        ))}
      </ol>

      <section className="flex flex-col gap-8">
        <SectionHeading
          label={t('education.label')}
          title={t('education.title')}
        />

        <ul className="grid gap-4 md:grid-cols-2">
          {education.map((entry) => (
            <li key={entry.qualification} className="panel p-6">
              <h3 className="display text-lg text-sg-ink">
                {entry.qualification}
              </h3>
              <p className="mono mt-2 text-xs text-sg-signal">
                {entry.institution}
              </p>
              {entry.note && (
                <p className="mt-3 text-[0.875rem] leading-relaxed text-sg-muted">
                  {entry.note}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
