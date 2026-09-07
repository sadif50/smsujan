'use client'

import { useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import { BlogCard } from './card'
import { ActionButton } from '../sg/action'
import { cn } from '@/lib/utils'
import type { BlogPost } from '@/types'

interface BlogListProps {
  posts: BlogPost[]
  locale: string
}

/**
 * The articles index.
 *
 * Search and a tag row filter one grid; the result count is announced
 * politely so a screen-reader user knows the list changed under them. There
 * is no separate "featured" shelf duplicating posts that are already in the
 * grid — a reader should never meet the same article twice on one screen.
 */
export function BlogList({ posts, locale }: BlogListProps) {
  const t = useTranslations()
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const allTags = useMemo(
    () => Array.from(new Set(posts.flatMap((post) => post.tags))).sort(),
    [posts]
  )

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return posts
      .filter((post) => {
        const matchesSearch =
          query === '' ||
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query))

        const matchesTag =
          selectedTag === null || post.tags.includes(selectedTag)

        return matchesSearch && matchesTag
      })
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
  }, [posts, searchQuery, selectedTag])

  const filtering = searchQuery.trim() !== '' || selectedTag !== null

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedTag(null)
  }

  const tagClasses = (active: boolean) =>
    cn(
      'chip transition-colors',
      active
        ? 'border-sg-signal/40 bg-sg-signal/10 text-sg-signal'
        : 'hover:text-sg-ink'
    )

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="blog-search" className="sr-only">
            {t('blog.search-label')}
          </label>
          <input
            id="blog-search"
            type="search"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value)
            }}
            placeholder={t('blog.search-placeholder')}
            className="min-w-0 flex-1 rounded-full border border-sg-line-strong bg-sg-surface-2 px-4 py-2.5 text-[0.9375rem] text-sg-ink transition-colors placeholder:text-sg-muted focus:border-sg-signal focus:outline-none"
          />
          {filtering && (
            <ActionButton onClick={clearFilters}>
              {t('blog.clear-filters')}
            </ActionButton>
          )}
        </div>

        <ul className="flex flex-wrap gap-1.5">
          <li>
            <button
              type="button"
              onClick={() => {
                setSelectedTag(null)
              }}
              aria-pressed={selectedTag === null}
              className={tagClasses(selectedTag === null)}
            >
              {t('blog.all')} ({posts.length})
            </button>
          </li>
          {allTags.map((tag) => {
            const count = posts.filter((post) => post.tags.includes(tag)).length
            const active = selectedTag === tag
            return (
              <li key={tag}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTag(active ? null : tag)
                  }}
                  aria-pressed={active}
                  className={tagClasses(active)}
                >
                  {tag} ({count})
                </button>
              </li>
            )
          })}
        </ul>

        <p role="status" aria-live="polite" className="sr-only">
          {filteredPosts.length === 1
            ? t('blog.one-result')
            : t('blog.multiple-results', { count: filteredPosts.length })}
        </p>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="panel flex flex-col items-start gap-5 p-8">
          <p className="display text-xl text-sg-ink">
            {filtering ? t('blog.no-results') : t('blog.not-found')}
          </p>
          {filtering && (
            <ActionButton onClick={clearFilters} variant="signal">
              {t('blog.clear-filters')}
            </ActionButton>
          )}
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <li key={post.id} className="flex">
              <BlogCard post={post} locale={locale} className="flex-1" />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
