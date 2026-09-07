'use client'

import { useTranslations } from 'next-intl'
import { ActionButton } from '../sg/action'

/** Page-through control for the projects list. */
export function ProjectPagination({
  page,
  totalPages,
  updatePage
}: {
  page: number
  totalPages: number
  updatePage: (page: number) => void
}) {
  const t = useTranslations()

  if (totalPages <= 1) return null

  return (
    <nav
      aria-label={t('pagination.label')}
      className="flex flex-wrap items-center justify-between gap-4 border-t border-sg-line pt-6"
    >
      <p className="mono text-xs text-sg-muted">
        <span className="text-sg-ink">{String(page).padStart(2, '0')}</span>
        <span aria-hidden="true"> / </span>
        {String(totalPages).padStart(2, '0')}
      </p>

      <div className="flex items-center gap-2">
        <ActionButton
          onClick={() => {
            if (page > 1) updatePage(page - 1)
          }}
          disabled={page <= 1}
        >
          {t('pagination.previous')}
        </ActionButton>
        <ActionButton
          onClick={() => {
            if (page < totalPages) updatePage(page + 1)
          }}
          disabled={page >= totalPages}
          arrow
        >
          {t('pagination.next')}
        </ActionButton>
      </div>
    </nav>
  )
}
