import { useTranslations } from 'next-intl'
import { Chip } from '../sg/chip'
import { type CareerProps } from '@/types'

/**
 * One employer.
 *
 * The company name leads, the dates sit on the same baseline at the right,
 * and the responsibilities read as a plain list. Nothing here is a card —
 * cards would put four borders between the reader and a comparison they are
 * trying to make down a single column.
 */
export function CareerItem({
  company,
  link,
  jobs,
  badges,
  current
}: CareerProps & { current?: boolean }) {
  const t = useTranslations()

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="display text-2xl text-sg-ink sm:text-3xl">
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-transparent underline-offset-[6px] transition-colors hover:text-sg-signal hover:decoration-current"
            >
              {company}
            </a>
          ) : (
            company
          )}
        </h2>

        {current && <Chip signal>{t('career.current')}</Chip>}

        <ul className="flex flex-wrap gap-1.5">
          {badges.map((badge) => (
            <li key={badge}>
              <Chip>{badge}</Chip>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 flex flex-col gap-8">
        {jobs.map((job) => (
          <div key={`${job.title}-${job.start}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-base font-semibold text-sg-ink">
                {job.title}
              </h3>
              <time className="mono shrink-0 whitespace-nowrap text-xs text-sg-muted">
                {job.start} — {job.end}
              </time>
            </div>

            <ul className="mt-4 flex flex-col gap-2.5">
              {job.description.map((line, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-[0.9375rem] leading-relaxed text-sg-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-sg-signal"
                  />
                  <span className="min-w-0">{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  )
}
