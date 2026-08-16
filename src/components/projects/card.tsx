import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { PAGES, subpage } from '@/constants'
import type { ProjectProps } from '@/types'

/**
 * A project entry.
 *
 * The screenshot used to live inside a hover tooltip, which meant a recruiter
 * on a phone never saw any of this work. It is inline now, in a hard-bordered
 * picture frame with its own caption bar, which is how a teletext page would
 * carry a picture region anyway.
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
    <ol className="flex flex-col gap-4 sm:gap-5">
      {projects.map(({ title, description, tags, image, video, link }, index) => {
        const page = subpage(PAGES.projects, offset + index + 1)
        const href = link.preview ?? link.github

        return (
          <li key={title} className="tt-panel">
            {/* The first entry is the flagship — it gets the headline field. */}
            <h3
              className={
                page === subpage(PAGES.projects, 1)
                  ? 'tt-bar tt-bar-yellow'
                  : 'tt-bar tt-bar-cyan'
              }
            >
              <span className="min-w-0">{title}</span>
              <span className="tt-display tt-display-latin shrink-0 text-base leading-none sm:text-lg">
                {page}
              </span>
            </h3>

            <div className="grid gap-4 p-3 sm:p-4 md:grid-cols-12">
              {(image ?? video) && (
                <figure className="md:col-span-5">
                  <div className="border border-tt-rule bg-tt-ground">
                    {video ? (
                      <video
                        className="aspect-[16/10] w-full object-cover"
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
                        className="aspect-[16/10] w-full object-cover"
                        width={1920}
                        height={1200}
                        src={image!}
                        alt={t('projects.preview-alt', { title })}
                        loading="lazy"
                      />
                    )}
                  </div>
                  <figcaption className="mt-1 text-[0.625rem] uppercase tracking-[0.1em] text-tt-dim">
                    {video ? t('projects.capture-video') : t('projects.capture')}
                  </figcaption>
                </figure>
              )}

              <div
                className={
                  image ?? video
                    ? 'flex flex-col gap-3 md:col-span-7'
                    : 'flex flex-col gap-3 md:col-span-12'
                }
              >
                <p className="max-w-[74ch] text-[0.8125rem] leading-relaxed text-tt-body">
                  {description}
                </p>

                {/* Labels only. The brand SVGs that used to sit in these
                    chips carried hardcoded vendor hex, which put a second
                    palette on a page whose colours each mean one thing. */}
                {tags.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <li
                        key={tag.name}
                        className="border border-tt-rule px-1.5 py-1 text-[0.625rem] font-bold uppercase leading-none tracking-[0.06em] text-tt-body"
                      >
                        {tag.name}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto flex flex-wrap gap-2 pt-1">
                  {link.preview && (
                    <a
                      href={link.preview}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-tt-field-yellow px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-tt-headline transition-colors hover:bg-tt-field-yellow hover:text-tt-ground"
                    >
                      {t('projects.preview')}
                      <span aria-hidden="true">&gt;</span>
                    </a>
                  )}
                  {link.github && (
                    <a
                      href={link.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-tt-rule-strong px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-tt-body transition-colors hover:bg-tt-body hover:text-tt-ground"
                    >
                      {t('projects.github')}
                    </a>
                  )}
                  {!link.preview && !link.github && href === undefined && (
                    <span className="text-[0.625rem] uppercase tracking-[0.1em] text-tt-dim">
                      {t('projects.no-link')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
