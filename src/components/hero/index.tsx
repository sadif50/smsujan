import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from 'next-view-transitions'
import { ActionLink } from '../sg/action'
import { SectionHeading } from '../sg/section-heading'
import { Stats } from '../sg/stats'
import { Marquee } from '../sg/marquee'
import { Chip } from '../sg/chip'
import { data, CV_URL, EMAIL } from '@/constants'
import { BLOG_POSTS } from '@/data'
import { withLocale } from '@/lib/seo'
import type { CareerProps, TranslationProject } from '@/types'

/**
 * The front page.
 *
 * A recruiter mid-skim has to leave the first viewport knowing three things:
 * what he builds, that it shipped commercially to paying strangers, and where
 * the CV is. Everything below that first screen is corroboration, in the
 * order a sceptical reader asks for it — the numbers, then the story, then
 * the products, then the employers, then the writing.
 */
export function Hero() {
  const t = useTranslations()
  const locale = useLocale()
  const { avatar, links } = data

  const companies = t.raw('career.companies') as CareerProps[]
  const projects = t.raw('projects.items') as TranslationProject[]
  const capabilities = t.raw('hero.capabilities') as Array<{
    title: string
    description: string
  }>

  const featuredProjects = projects.slice(0, 3)
  const currentRole = companies[0]

  const latestPosts = [...BLOG_POSTS]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 2)

  const stats = [
    {
      value: '3+',
      label: t('figures.years.label'),
      note: t('figures.years.note')
    },
    {
      value: '2',
      label: t('figures.apps.label'),
      note: t('figures.apps.note')
    },
    {
      value: '5.00',
      label: t('figures.rating.label'),
      note: t('figures.rating.note')
    },
    {
      value: '20+',
      label: t('figures.interviews.label'),
      note: t('figures.interviews.note')
    }
  ]

  const stack = String(t('hero.stack'))
    .split(',')
    .map((item) => item.trim())

  return (
    <>
      {/* ---- 01 · the thesis -------------------------------------------- */}
      <section className="flex flex-col gap-12">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex animate-rise flex-col items-start gap-7 lg:col-span-7">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="chip chip-signal">
                <span
                  aria-hidden="true"
                  className="pulse-dot size-1.5 rounded-full bg-current"
                />
                {t('hero.available')}
              </span>
              <span className="mono text-xs text-sg-muted">{t('hero.location')}</span>
            </p>

            <p className="eyebrow -mb-2 text-sg-muted">{t('hero.role')}</p>

            <h1 className="display text-[clamp(2.5rem,6vw,4rem)] text-sg-ink">
              {t('hero.headline.before')}{' '}
              <span className="marked text-sg-signal">
                {t('hero.headline.marked')}
              </span>{' '}
              {t('hero.headline.after')}
            </h1>

            <p className="max-w-[52ch] text-base leading-relaxed text-sg-muted sm:text-lg">
              {t('hero.standfirst')}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <ActionLink href={CV_URL} external variant="signal" arrow>
                {t('hero.cta.cv')}
              </ActionLink>
              <ActionLink
                href={withLocale('/projects', locale)}
                variant="outline"
                arrow
              >
                {t('hero.cta.projects')}
              </ActionLink>
            </div>

            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
              {links.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono text-xs text-sg-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-sg-signal hover:decoration-current"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* The portrait carries the one credential a stranger can verify
              without leaving the page: a public App Store rating. */}
          <div className="lg:col-span-5">
            <figure className="panel flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/5] w-full flex-1 bg-sg-surface-2 sm:aspect-[5/4] lg:aspect-auto lg:min-h-[26rem]">
                <Image
                  src="/assets/avatar.webp"
                  alt={t('hero.portrait-alt', { name: avatar.name })}
                  fill
                  priority
                  sizes="(min-width: 1024px) 34rem, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="flex shrink-0 items-center gap-3 border-t border-sg-line p-4">
                <span
                  aria-hidden="true"
                  className="mono flex size-9 shrink-0 items-center justify-center rounded-full bg-sg-field text-sm font-medium text-sg-on-signal"
                >
                  5.0
                </span>
                <p className="text-[0.8125rem] leading-snug text-sg-muted">
                  {t('hero.rating-note')}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        <Marquee
          items={stack}
          label={t('hero.stack-title')}
          className="border-y border-sg-line"
        />

        <Stats stats={stats} />
      </section>

      {/* ---- 02 · the profile -------------------------------------------- */}
      <section id="profile" className="flex flex-col gap-10 scroll-mt-28">
        <SectionHeading
          index="01"
          label={t('header.about.title')}
          title={t('hero.about.title')}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="prose lg:col-span-7">
            {String(t('hero.about.description'))
              .split('\n\n')
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
          </div>

          <ul className="flex flex-col gap-3 lg:col-span-5">
            {capabilities.map((capability, index) => (
              <li key={capability.title} className="panel p-5">
                <div className="flex items-baseline gap-3">
                  <span className="mono text-[0.6875rem] text-sg-signal">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="display text-lg text-sg-ink">
                    {capability.title}
                  </h3>
                </div>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-sg-muted">
                  {capability.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- 02 · where ---------------------------------------------------- */}
      {currentRole && (
        <section className="flex flex-col gap-10">
          <SectionHeading
            index="02"
            label={t('header.career.title')}
            title={t('hero.now.title')}
            standfirst={t('hero.now.standfirst')}
            aside={
              <ActionLink
                href={withLocale('/career', locale)}
                variant="outline"
                arrow
              >
                {t('hero.now.all')}
              </ActionLink>
            }
          />

          <div className="panel p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="display text-2xl text-sg-ink">
                {currentRole.jobs[0]?.title} ·{' '}
                <span className="text-sg-signal">{currentRole.company}</span>
              </h3>
              <p className="mono text-xs text-sg-muted">
                {currentRole.jobs[0]?.start} — {currentRole.jobs[0]?.end}
              </p>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {currentRole.jobs[0]?.description.slice(0, 4).map((line) => (
                <li
                  key={line}
                  className="flex gap-3 text-[0.875rem] leading-relaxed text-sg-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-sg-signal"
                  />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---- 03 · selected work ------------------------------------------ */}
      <section className="flex flex-col gap-10">
        <SectionHeading
          index="03"
          label={t('projects.title')}
          title={t('hero.work.title')}
          standfirst={t('hero.work.standfirst')}
          aside={
            <ActionLink
              href={withLocale('/projects', locale)}
              variant="outline"
              arrow
            >
              {t('hero.work.all')}
            </ActionLink>
          }
        />

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => {
            const href = project.link.preview ?? project.link.github

            const inner = (
              <>
                <span className="mono text-[0.6875rem] text-sg-signal">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="display mt-3 text-xl leading-snug text-sg-ink">
                  {project.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-[0.875rem] leading-relaxed text-sg-muted">
                  {project.description}
                </p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <li key={tag.name}>
                      <Chip>{tag.name}</Chip>
                    </li>
                  ))}
                </ul>
              </>
            )

            return (
              <li key={project.title} className="flex">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="panel panel-link flex flex-1 flex-col p-6"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="panel flex flex-1 flex-col p-6">{inner}</div>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      {/* ---- 05 · writing --------------------------------------------------- */}
      <section className="flex flex-col gap-10">
        <SectionHeading
          index="04"
          label={t('blog.title')}
          title={t('hero.writing.title')}
          standfirst={t('hero.writing.standfirst')}
          aside={
            <ActionLink
              href={withLocale('/blog', locale)}
              variant="outline"
              arrow
            >
              {t('hero.writing.all')}
            </ActionLink>
          }
        />

        <ul className="grid gap-4 md:grid-cols-2">
          {latestPosts.map((post) => (
            <li key={post.id} className="flex">
              <Link
                href={withLocale(`/blog/${post.slug}`, locale)}
                className="panel panel-link flex flex-1 flex-col p-6"
              >
                <p className="mono text-[0.6875rem] text-sg-muted">
                  <time dateTime={post.publishedAt}>
                    {new Intl.DateTimeFormat('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    }).format(new Date(post.publishedAt))}
                  </time>
                  <span aria-hidden="true"> · </span>
                  {post.readTime} {t('blog.min-read')}
                </p>
                <h3 className="display mt-3 text-xl leading-snug text-sg-ink">
                  {post.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-[0.875rem] leading-relaxed text-sg-muted">
                  {post.excerpt}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---- 06 · the ask ---------------------------------------------------- */}
      <section className="panel overflow-hidden">
        <div className="signal-glow flex flex-col items-start gap-6 p-8 sm:p-12">
          <p className="eyebrow text-sg-signal">{t('hero.cv.eyebrow')}</p>
          <h2 className="display max-w-[20ch] text-[clamp(1.875rem,4.5vw,3rem)] text-sg-ink">
            {t('hero.cv.title')}
          </h2>
          <p className="max-w-[54ch] text-base leading-relaxed text-sg-muted">
            {t('hero.cv.description')}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <ActionLink href={CV_URL} external variant="signal" arrow>
              {t('hero.cv.action')}
            </ActionLink>
            <ActionLink href={`mailto:${EMAIL}`} variant="outline" external>
              {EMAIL}
            </ActionLink>
          </div>
        </div>
      </section>
    </>
  )
}
