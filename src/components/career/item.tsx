import { useTranslations } from 'next-intl'
import { type CareerProps } from '@/types'

/**
 * One employer's entry.
 *
 * Roles are laid out as a table would be — dates pinned to their own column
 * at a fixed position — because the reader is comparing dates across four
 * employers, not reading them as sentences.
 */
export function CareerItem({ link, jobs, badges }: CareerProps) {
  const t = useTranslations()

  return (
    <>
      {badges.length > 0 && (
        <ul className="mb-4 flex flex-wrap gap-1.5">
          {badges.map((badge) => (
            <li
              key={badge}
              className="border border-tt-rule px-1.5 py-1 text-[0.625rem] font-bold uppercase leading-none tracking-[0.08em] text-tt-status"
            >
              {badge}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col gap-5">
        {jobs.map((job) => (
          <div key={`${job.title}-${job.start}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-tt-rule pb-2">
              <h3 className="text-sm font-bold uppercase tracking-[0.04em] text-tt-headline">
                {job.title}
              </h3>
              <time className="tt-row shrink-0 whitespace-nowrap font-bold text-tt-data">
                {job.start} — {job.end}
              </time>
            </div>

            <ul className="mt-2.5 flex flex-col gap-1.5">
              {job.description.map((line, index) => (
                <li key={index} className="tt-row flex gap-3 text-tt-body">
                  <span aria-hidden="true" className="shrink-0 text-tt-data">
                    &#9632;
                  </span>
                  <span className="min-w-0">{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 border border-tt-field-cyan px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-tt-data transition-colors hover:bg-tt-field-cyan hover:text-tt-ground"
        >
          {t('career.viewMore')}
          <span aria-hidden="true">&gt;</span>
        </a>
      )}
    </>
  )
}
