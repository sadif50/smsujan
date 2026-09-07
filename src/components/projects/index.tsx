'use client'

import { usePagination } from '@/hook/use-pagination'
import { ProjectCard } from './card'
import { ProjectPagination } from './pagination'
import { useLocale, useMessages, useTranslations } from 'next-intl'
import { withLocale } from '@/lib/seo'
import { SectionHeading } from '../sg/section-heading'
import { ActionLink } from '../sg/action'
import { CV_URL } from '@/constants'
import {
  type ProjectProps,
  type TranslationMessages,
  type TranslationProject
} from '@/types'

/** The projects page: shipped products first, then the rest, paginated. */
export function Projects() {
  const t = useTranslations()
  const locale = useLocale()
  const messages = useMessages() as TranslationMessages

  const rawProjectsItems = messages?.projects?.items ?? []

  const projectsItems: ProjectProps[] = rawProjectsItems.map(
    (project: TranslationProject) => ({
      ...project,
      tags: project.tags?.map((tag) => ({ name: tag.name })) ?? []
    })
  )

  const { currentProjects, page, totalPages, updatePage, limit } =
    usePagination({
      projects: projectsItems
    })

  if (currentProjects.length === 0 || page < 1 || page > totalPages) {
    return (
      <div className="panel flex flex-col items-start gap-5 p-8">
        <p className="display text-xl text-sg-ink">
          {t('projects.not-found')}
        </p>
        <ActionLink
          href={withLocale('/projects', locale)}
          variant="outline"
          arrow
        >
          {t('projects.title')}
        </ActionLink>
      </div>
    )
  }

  return (
    <>
      <SectionHeading
        as="h1"
        index="03"
        label={t('header.projects.title')}
        title={t('projects.title')}
        standfirst={t('projects.standfirst')}
        aside={
          <ActionLink href={CV_URL} external variant="signal" arrow>
            {t('hero.cta.cv')}
          </ActionLink>
        }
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
