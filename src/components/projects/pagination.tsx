'use client'

import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'

/**
 * The subpage carousel control.
 *
 * A teletext page with more than one screenful of content cycles subpages and
 * offers HOLD to stop it. This one is permanently held — the reader advances
 * it — and it says so, because a page that moves on its own while someone is
 * reading it is a defect wearing a costume.
 */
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

  const stepClasses =
    'flex items-center gap-1.5 border border-tt-rule-strong px-2.5 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] transition-colors'

  return (
    <nav
      aria-label={t('teletext.subpages')}
      className="flex flex-wrap items-center justify-between gap-3 border border-tt-rule px-3 py-2"
    >
      <div className="flex items-center gap-3">
        <span className="text-cell font-bold uppercase tracking-[0.12em] text-tt-data">
          {t('teletext.subpages')}
        </span>
        <span className="tt-tabular text-xs font-bold text-tt-body">
          {String(page).padStart(2, '0')}/{String(totalPages).padStart(2, '0')}
        </span>
        <span className="border border-tt-field-green px-1.5 py-0.5 text-[0.5625rem] font-bold uppercase tracking-[0.1em] text-tt-status">
          {t('teletext.hold')}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (page > 1) updatePage(page - 1)
          }}
          disabled={page <= 1}
          className={cn(
            stepClasses,
            page <= 1
              ? 'cursor-not-allowed text-tt-dim opacity-45'
              : 'text-tt-body hover:bg-tt-body hover:text-tt-ground'
          )}
        >
          <span aria-hidden="true">&lt;&lt;</span>
          {t('pagination.previous')}
        </button>

        <button
          type="button"
          onClick={() => {
            if (page < totalPages) updatePage(page + 1)
          }}
          disabled={page >= totalPages}
          className={cn(
            stepClasses,
            page >= totalPages
              ? 'cursor-not-allowed text-tt-dim opacity-45'
              : 'text-tt-body hover:bg-tt-body hover:text-tt-ground'
          )}
        >
          {t('pagination.next')}
          <span aria-hidden="true">&gt;&gt;</span>
        </button>
      </div>
    </nav>
  )
}
