import { useLocale, useTranslations } from 'next-intl'
import { Panel, RuleLabel } from '../tt/panel'
import { KeyLink } from '../tt/key'
import { IndexList, type IndexRow } from '../tt/index-list'
import { Figures } from '../tt/figures'
import { Reveal } from '../tt/reveal'
import { Mosaic, SHOP_LARGE, DOCUMENT, STAR } from '../tt/mosaic'
import { data, CV_URL, EMAIL, PAGES, subpage } from '@/constants'
import { BLOG_POSTS } from '@/data'
import { withLocale } from '@/lib/seo'
import type { CareerProps, TranslationProject } from '@/types'

/**
 * Page 100 — the index page of the service.
 *
 * A teletext front page exists to be read in one glance and then keyed away
 * from, which is exactly the job here: a recruiter mid-skim has to leave this
 * viewport knowing what he builds, that it shipped commercially, and where
 * the CV is. The headline states the mechanism, the figures prove it, the
 * yellow key takes the CV, and the numbered index offers everything else by
 * address.
 */
export function Hero() {
  const t = useTranslations()
  const locale = useLocale()
  const { links } = data

  const companies = t.raw('career.companies') as CareerProps[]
  const projects = t.raw('projects.items') as TranslationProject[]

  const latestPosts = [...BLOG_POSTS]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    )
    .slice(0, 2)

  /* The index is built from what actually exists, not from a fixed list. */
  const index: IndexRow[] = [
    ...companies.slice(0, 1).map((company, i) => ({
      page: subpage(PAGES.career, i + 1),
      title: `${company.company} — ${company.jobs[0]?.title ?? ''}`,
      href: withLocale('/career', locale),
      note: company.jobs[0]?.end,
      tone: 'status' as const,
    })),
    ...projects.slice(0, 2).map((project, i) => ({
      page: subpage(PAGES.projects, i + 1),
      title: project.title,
      href: withLocale('/projects', locale),
    })),
    ...latestPosts.map((post, i) => ({
      page: subpage(PAGES.blog, BLOG_POSTS.length - i),
      title: post.title,
      href: withLocale(`/blog/${post.slug}`, locale),
      note: `${post.readTime} min`,
      tone: 'feature' as const,
    })),
    {
      page: PAGES.contact,
      title: t('teletext.index.contact'),
      href: withLocale('/contact', locale),
      tone: 'headline' as const,
    },
  ]

  const figures = [
    {
      value: '3+',
      label: t('figures.years.label'),
      note: t('figures.years.note'),
    },
    {
      value: '5.00',
      label: t('figures.rating.label'),
      note: t('figures.rating.note'),
    },
    {
      value: '20+',
      label: t('figures.interviews.label'),
      note: t('figures.interviews.note'),
    },
    {
      value: '4',
      label: t('figures.mentored.label'),
      note: t('figures.mentored.note'),
    },
    {
      value: '100+',
      label: t('figures.sites.label'),
      note: t('figures.sites.note'),
    },
  ]

  const stack = String(t('hero.stack'))
    .split(',')
    .map((item) => item.trim())

  return (
    <>
      {/* ---- the thesis viewport ---------------------------------------- */}
      <div className="grid items-start gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="animate-tt-tune-in">
            <h1 className="tt-display tt-display-glow tt-page-title text-[clamp(2.5rem,8.5vw,5.25rem)] ">
              {t('hero.headline')}
            </h1>
            <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-tt-body sm:text-[0.9375rem]">
              {t('hero.standfirst')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <KeyLink
              href={CV_URL}
              external
              tone="yellow"
              chevron
              className="px-4 py-2.5 text-sm"
            >
              {t('hero.cta.cv')}
            </KeyLink>
            <KeyLink
              href={withLocale('/projects', locale)}
              tone="cyan"
              chevron
              className="px-4 py-2.5 text-sm"
            >
              {t('hero.cta.projects')}
            </KeyLink>
          </div>

          <div className="flex items-center gap-3 border-t border-tt-rule pt-3">
            <span className="size-2 shrink-0 bg-tt-status" aria-hidden="true" />
            <p className="text-cell font-bold uppercase tracking-[0.12em] text-tt-status">
              {t('hero.available')}
            </p>
            <span className="text-cell uppercase tracking-[0.1em] text-tt-dim">
              {t('hero.location')}
            </span>
          </div>

          {/* The proof sits directly under the claim, inside the first
              viewport, rather than in a strip the reader has to scroll to. */}
          <div className="border border-tt-rule">
            <RuleLabel className="border-b border-tt-rule px-3 py-2">
              {t('figures.title')}
            </RuleLabel>
            <Figures figures={figures} layout="rows" className="px-3" />
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* The picture region: the block graphic is the world's loudest
 device, so it runs at picture scale against the headline rather
 than shrinking to an icon. */}
          <div className="border border-tt-rule">
            <div className="flex items-center justify-center px-4 py-5 sm:py-6">
              <Mosaic
                bitmap={SHOP_LARGE}
                className="h-auto w-full max-w-[22rem] text-tt-data"
              />
            </div>
            <p className="border-t border-tt-rule px-3 py-2 text-[0.6875rem] uppercase leading-tight tracking-[0.08em] text-tt-dim">
              {t('hero.mosaic-note')}
            </p>
          </div>

          <Panel
            title={t('teletext.latest')}
            page={`01/${String(index.length).padStart(2, '0')}`}
            field="cyan"
            bodyClassName="p-0 px-3 sm:px-4"
          >
            <IndexList rows={index} />
          </Panel>
        </div>
      </div>

      {/* ---- the CV, given the loudest field on the page ----------------- */}
      <div className="flex flex-col gap-4 border border-tt-rule bg-tt-field-yellow p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5">
        <Mosaic
          bitmap={DOCUMENT}
          className="size-12 shrink-0 text-tt-on-field sm:size-16"
        />
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-bold uppercase tracking-[0.06em] text-tt-on-field sm:text-lg">
            {t('hero.cv.title')}
          </h2>
          <p className="mt-1 max-w-[56ch] text-xs leading-relaxed text-tt-on-field/85 sm:text-[0.8125rem]">
            {t('hero.cv.description')}
          </p>
        </div>
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center justify-between gap-3 border border-tt-on-field px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-tt-on-field transition-colors hover:bg-tt-on-field hover:text-tt-field-yellow sm:text-sm"
        >
          {t('hero.cv.action')}
          <span aria-hidden="true">&gt;</span>
        </a>
      </div>

      {/* ---- the long read ----------------------------------------------- */}
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Panel
          title={t('teletext.profile')}
          page={PAGES.profile}
          field="yellow"
          className="lg:col-span-8"
        >
          <p className="mb-4 border-b border-tt-rule pb-4 text-[0.8125rem] font-bold uppercase leading-relaxed tracking-[0.04em] text-tt-data">
            {t('hero.about.title')}
          </p>
          <div className="prose">
            {String(t('hero.about.description'))
              .split('\n\n')
              .map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
          </div>
        </Panel>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <Panel title={t('hero.stack-title')} field="cyan">
            <ul className="flex flex-wrap gap-1.5">
              {stack.map((item) => (
                <li
                  key={item}
                  className="border border-tt-rule px-1.5 py-1 text-[0.625rem] font-bold uppercase leading-none tracking-[0.06em] text-tt-body"
                >
                  {item}
                </li>
              ))}
            </ul>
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

            <div className="mt-3 border-t border-tt-rule pt-3">
              <p className="mb-2 text-cell font-bold uppercase tracking-[0.12em] text-tt-alert">
                {t('teletext.email-label')}
              </p>
              <Reveal label={t('teletext.email-label')}>
                <a
                  href={`mailto:${EMAIL}`}
                  className="tt-row break-all text-tt-body underline underline-offset-4"
                >
                  {EMAIL}
                </a>
              </Reveal>
            </div>
          </Panel>

          <div className="flex items-center gap-3 border border-tt-rule px-3 py-3">
            <Mosaic
              bitmap={STAR}
              className="size-8 shrink-0 text-tt-headline"
            />
            <p className="text-[0.6875rem] leading-tight text-tt-body">
              {t('hero.rating-note')}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
