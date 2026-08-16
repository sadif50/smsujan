'use client'

import { usePagination } from '@/hook/use-pagination'
import { ProjectCard } from './card'
import { ProjectPagination } from './pagination'
import { useLocale, useMessages, useTranslations } from 'next-intl'
import { withLocale } from '@/lib/seo'
import { KeyLink } from '../tt/key'
import { Mosaic, TERMINAL } from '../tt/mosaic'
import {
  type ProjectProps,
  type TranslationMessages,
  type TranslationProject,
} from '@/types'

/**
 * Page 300 — the projects magazine.
 *
 * Pagination is the subpage carousel a teletext page uses when it has more
 * content than one screenful, held rather than auto-rotating: rotating a
 * reader's content out from under them is a genuine accessibility failure,
 * and HOLD is part of this world's own vocabulary anyway.
 */
export function Projects() {
  const t = useTranslations()
  const locale = useLocale()
  const messages = useMessages() as TranslationMessages

  const rawProjectsItems = messages?.projects?.items || []

  const projectsItems: ProjectProps[] = rawProjectsItems.map(
    (project: TranslationProject) => ({
      ...project,
      tags: project.tags?.map((tag) => ({ name: tag.name })) ?? [],
    }),
  )

  const { currentProjects, page, totalPages, updatePage, limit } =
    usePagination({
      projects: projectsItems,
    })

  if (currentProjects.length === 0 || page < 1 || page > totalPages) {
    return (
      <div className="flex flex-col items-start gap-4 border border-tt-rule p-6">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-tt-alert">
          {t('projects.not-found')}
        </p>
        <KeyLink href={withLocale('/projects', locale)} tone="cyan" chevron>
          {t('teletext.back-to-index')}
        </KeyLink>
      </div>
    )
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-tt-rule-strong pb-4">
        <div>
          <h1 className="tt-display tt-display-glow tt-page-title text-[clamp(2.5rem,7.5vw,4.5rem)] ">
            {t('projects.title')}
          </h1>
          <p className="mt-2 max-w-[56ch] text-[0.8125rem] leading-relaxed text-tt-body">
            {t('projects.standfirst')}
          </p>
        </div>
        <Mosaic
          bitmap={TERMINAL}
          className="hidden size-16 shrink-0 text-tt-data sm:block"
        />
      </div>

      <ProjectPagination
        page={page}
        totalPages={totalPages}
        updatePage={updatePage}
      />

      <ProjectCard projects={currentProjects} offset={(page - 1) * limit} />

      <ProjectPagination
        page={page}
        totalPages={totalPages}
        updatePage={updatePage}
      />
    </>
  )
}
