import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import type { ProjectProps } from '@/types'

const LIMIT = 8

export function usePagination({ projects }: { projects: ProjectProps[] }) {
  const searchParams = useSearchParams()
  const [page, setPage] = useState<number>(
    Number(searchParams.get('page') ?? 1)
  )

  const offset = (page - 1) * LIMIT
  const totalPages = Math.max(1, Math.ceil(projects.length / LIMIT))

  const updatePage = (newPage: number) => {
    window.scrollTo({ top: 0 })
    setPage(newPage)
  }

  const currentProjects = projects.slice(offset, offset + LIMIT)

  return { currentProjects, page, totalPages, updatePage, limit: LIMIT }
}
