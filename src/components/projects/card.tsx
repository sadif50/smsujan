import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Chip } from '../sg/chip'
import type { ProjectProps } from '@/types'

/**
 * A project entry.
 *
 * Where a screenshot exists it is inline rather than hidden behind a hover
 * tooltip — a recruiter on a phone has no hover, and work that is invisible
 * on mobile is not a portfolio. Entries with a screenshot alternate sides so
 * a long list keeps a rhythm; entries without one split into a reading column
 * and a meta column instead, rather than leaving half the panel empty.
 */
export function ProjectCard({
  projects,
  offset = 0
}: {
  projects: ProjectProps[]
  offset?: number
}) {
  const t = useTranslations()

  return (
    <ol className="flex flex-col gap-5">
      {projects.map(
        ({ title, description, tags, image, video, link }, index) => {
          const number = String(offset + index + 1).padStart(2, '0')
          const hasMedia = Boolean(image ?? video)
          const flipped = (offset + index) % 2 === 1

          const meta = (
            <>
              {tags.length > 0 && (
                <ul className="flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <li key={tag.name}>
                      <Chip>{tag.name}</Chip>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {link.preview && (
                  <a
                    href={link.preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono group inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-sg-signal underline decoration-transparent underline-offset-[6px] transition-colors hover:decoration-current"
                  >
                    {t('projects.preview')}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </a>
                )}
                {link.github && (
                  <a
                    href={link.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-sg-muted underline decoration-transparent underline-offset-[6px] transition-colors hover:text-sg-ink hover:decoration-current"
                  >
                    {t('projects.github')}
                  </a>
                )}
                {!link.preview && !link.github && (
                  <span className="mono text-xs uppercase tracking-[0.12em] text-sg-muted">
                    {t('projects.no-link')}
                  </span>
                )}
              </div>
            </>
          )

          return (
            <li key={title} className="panel overflow-hidden">
              <div className="grid md:grid-cols-12">
                {hasMedia && (
                  <figure
                    className={
                      flipped ? 'md:order-last md:col-span-5' : 'md:col-span-5'
                    }
                  >
                    <div className="relative aspect-[16/10] w-full bg-sg-surface-2">
                      {video ? (
                        <video
                          className="size-full object-cover"
                          width={1920}
                          height={1200}
                          muted
                          autoPlay
                          loop
                          playsInline
                          aria-label={title}
                        >
                          <source src={video} type="video/webm" />
                        </video>
                      ) : (
                        <Image
                          className="object-cover"
                          fill
                          sizes="(min-width: 768px) 26rem, 100vw"
                          src={image!}
                          alt={t('projects.preview-alt', { title })}
                          loading="lazy"
                        />
                      )}
                    </div>
                  </figure>
                )}

                <div
                  className={
                    hasMedia
                      ? 'flex flex-col gap-5 p-6 sm:p-8 md:col-span-7'
                      : 'flex flex-col gap-6 p-6 sm:p-8 md:col-span-12'
                  }
                >
                  <div className="flex items-baseline gap-3">
                    <span className="mono text-[0.6875rem] text-sg-signal">
                      {number}
                    </span>
                    <h2 className="display text-xl leading-snug text-sg-ink sm:text-2xl">
                      {title}
                    </h2>
                  </div>

                  {hasMedia ? (
                    <>
                      <p className="text-[0.9375rem] leading-relaxed text-sg-muted">
                        {description}
                      </p>
                      <div className="mt-auto flex flex-col gap-4">{meta}</div>
                    </>
                  ) : (
                    <div className="grid gap-6 md:grid-cols-12 md:gap-10">
                      <p className="text-[0.9375rem] leading-relaxed text-sg-muted md:col-span-7">
                        {description}
                      </p>
                      <div className="flex flex-col gap-4 md:col-span-5">
                        {meta}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </li>
          )
        }
      )}
    </ol>
  )
}
