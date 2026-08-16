import { useTranslations } from 'next-intl'
import { CareerItem } from './item'
import { Panel, RuleLabel } from '../tt/panel'
import { Mosaic, STACK } from '../tt/mosaic'
import { PAGES, subpage } from '@/constants'
import type { CareerProps } from '@/types'

/**
 * Page 200 — the career magazine.
 *
 * Each employer is a subpage of 200, numbered in the order they are read, and
 * the index at the top is the magazine's contents list. A recruiter scanning
 * dates gets them in a ruled column at a fixed position on every entry
 * rather than hunting for them inside prose.
 */
export function Career() {
  const t = useTranslations('career')
  const tt = useTranslations()
  const companies: CareerProps[] = t.raw('companies')

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-tt-rule-strong pb-4">
        <div>
          <h1 className="tt-display tt-display-glow tt-page-title text-[clamp(2.5rem,7.5vw,4.5rem)] ">
            {t('title')}
          </h1>
          <p className="mt-2 max-w-[56ch] text-[0.8125rem] leading-relaxed text-tt-body">
            {tt('career.standfirst')}
          </p>
        </div>
        <Mosaic
          bitmap={STACK}
          className="hidden size-16 shrink-0 text-tt-data sm:block"
        />
      </div>

      <nav aria-label={tt('teletext.index-label')}>
        <RuleLabel className="mb-2">{tt('teletext.subpages')}</RuleLabel>
        <ul className="flex flex-wrap gap-1.5">
          {companies.map((company, index) => (
            <li key={company.company}>
              <a
                href={`#career-${subpage(PAGES.career, index + 1)}`}
                className="flex items-baseline gap-2 border border-tt-rule-strong px-2 py-1 text-[0.6875rem] font-bold uppercase leading-none tracking-[0.08em] text-tt-body transition-colors hover:bg-tt-data hover:text-tt-ground"
              >
                <span className="tt-tabular text-tt-data">
                  {subpage(PAGES.career, index + 1)}
                </span>
                {company.company}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ol className="flex flex-col gap-4 sm:gap-5">
        {companies.map((company, index) => {
          const page = subpage(PAGES.career, index + 1)
          return (
            <li
              key={company.company}
              id={`career-${page}`}
              className="scroll-mt-36"
            >
              <Panel
                title={company.company}
                page={page}
                field={index === 0 ? 'yellow' : 'cyan'}
              >
                <CareerItem {...company} />
              </Panel>
            </li>
          )
        })}
      </ol>
    </>
  )
}
