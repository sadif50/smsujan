'use client'

import { usePagination } from '@/hook/use-pagination'
import { Button } from '../ui/button'
import { ProjectCard } from './card'
import { ProjectPagination } from './pagination'
import { useLocale, useMessages, useTranslations } from 'next-intl'
import { withLocale } from '@/lib/seo'
import { TerminalIcon } from 'lucide-react'
import {
  type ProjectProps,
  type TranslationMessages,
  type TranslationProject
} from '@/types'
import { iconMap } from '@/data'

export function Projects() {
  const t = useTranslations()
  const locale = useLocale()
  const messages = useMessages() as TranslationMessages

  const rawProjectsItems = messages?.projects?.items || []

  const projectsItems: ProjectProps[] = rawProjectsItems.map(
    (project: TranslationProject) => ({
      ...project,
      tags:
        project.tags?.map((tag) => ({
          ...tag,
          icon: iconMap[tag.icon] ?? iconMap.DefaultIcon!
        })) || []
    })
  )

  const { currentProjects, page, totalPages, updatePage } = usePagination({
    projects: projectsItems
  })

  return (
    <>
      {currentProjects.length === 0 || page < 1 || page > totalPages ? (
        <Button variant='secondary' size='sm' asChild>
          <a href={withLocale('/projects', locale)}>
            {t('projects.not-found')}
          </a>
        </Button>
      ) : (
        <>
          <h1 className='dark:text-neutral-100 text-neutral-800 flex gap-x-4 items-center text-3xl font-bold text-balance'>
            <TerminalIcon className='size-6 animate-pulse stroke-[1.5]' />
            {t('projects.title')}
          </h1>

          <ProjectCard projects={currentProjects} />
          <ProjectPagination
            page={page}
            totalPages={totalPages}
            updatePage={updatePage}
          />
        </>
      )}
    </>
  )
}
