'use client'

import { useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from 'next-view-transitions'
import { BlogCard, pageForPost } from './card'
import { RuleLabel } from '../tt/panel'
import { withLocale } from '@/lib/seo'
import { cn } from '@/lib/utils'
import type { BlogPost } from '@/types'

interface BlogListProps {
  posts: BlogPost[]
  locale: string
}

/**
 * Page 400 — the articles magazine.
 *
 * The full contents list comes first, as a magazine index of numbered pages,
 * because that is what a reader scans. The featured pieces get content cards
 * beneath it. Filtering is a row of keys, and the count is announced politely
 * so a screen-reader user knows the list changed under them.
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

        const matchesTag = selectedTag === null || post.tags.includes(selectedTag)

        return matchesSearch && matchesTag
      })
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
  }, [posts, searchQuery, selectedTag])

  const filtering = searchQuery.trim() !== '' || selectedTag !== null
  const featured = filteredPosts.filter((post) => post.featured)

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedTag(null)
  }

  return (
    <>
      {/* ---- filter keys --------------------------------------------- */}
      <div className="flex flex-col gap-3 border border-tt-rule p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label
            htmlFor="blog-search"
            className="text-cell font-bold uppercase tracking-[0.12em] text-tt-data"
          >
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
            className="min-w-0 flex-1 border border-tt-rule-strong bg-transparent px-2 py-1.5 text-xs tracking-[0.04em] text-tt-body placeholder:text-tt-dim focus:border-tt-field-yellow focus:outline-none"
          />
          {filtering && (
            <button
              type="button"
              onClick={clearFilters}
              className="border border-tt-field-red px-2 py-1.5 text-[0.625rem] font-bold uppercase tracking-[0.1em] text-tt-alert transition-colors hover:bg-tt-field-red hover:text-tt-ground"
            >
              {t('blog.clear-filters')}
            </button>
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
              className={cn(
                'border border-tt-rule-strong px-1.5 py-1 text-[0.625rem] font-bold uppercase leading-none tracking-[0.06em] transition-colors',
                selectedTag === null
                  ? 'bg-tt-field-cyan text-tt-on-field'
                  : 'text-tt-body hover:bg-tt-body hover:text-tt-ground'
              )}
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
                  className={cn(
                    'border border-tt-rule-strong px-1.5 py-1 text-[0.625rem] font-bold uppercase leading-none tracking-[0.06em] transition-colors',
                    active
                      ? 'bg-tt-field-cyan text-tt-on-field'
                      : 'text-tt-body hover:bg-tt-body hover:text-tt-ground'
                  )}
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
        <div className="flex flex-col items-start gap-4 border border-tt-rule p-6">
          <p className="text-sm font-bold uppercase tracking-[0.08em] text-tt-alert">
            {filtering ? t('blog.no-results') : t('blog.not-found')}
          </p>
          {filtering && (
            <button
              type="button"
              onClick={clearFilters}
              className="border border-tt-field-cyan px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-tt-data transition-colors hover:bg-tt-field-cyan hover:text-tt-ground"
            >
              {t('blog.clear-filters')}
            </button>
          )}
        </div>
      ) : (
        <>
          {/* ---- the contents list ---------------------------------- */}
          <section>
            <RuleLabel className="mb-2">
              {filtering
                ? t('blog.multiple-results', { count: filteredPosts.length })
                : t('blog.contents')}
            </RuleLabel>

            <ul className="divide-y divide-tt-rule border-y border-tt-rule">
              {filteredPosts.map((post) => (
                <li key={post.id}>
                  <Link
                    href={withLocale(`/blog/${post.slug}`, locale)}
                    className="tt-row group flex items-baseline gap-3 py-2"
                  >
                    <span
                      className={cn(
                        'tt-tabular shrink-0 font-bold',
                        post.featured ? 'text-tt-feature' : 'text-tt-data'
                      )}
                    >
                      {pageForPost(post)}
                    </span>
                    <span className="min-w-0 flex-1 text-tt-body group-hover:bg-tt-body group-hover:text-tt-ground">
                      {post.title}
                    </span>
                    <span className="shrink-0 text-[0.625rem] uppercase tracking-[0.08em] text-tt-dim group-hover:text-tt-body">
                      {post.readTime} {t('blog.min-read')}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* ---- the featured pieces --------------------------------- */}
          {featured.length > 0 && !filtering && (
            <section className="flex flex-col gap-3">
              <RuleLabel tone="feature">{t('blog.featured')}</RuleLabel>
              <div className="grid gap-4 md:grid-cols-2">
                {featured.map((post) => (
                  <BlogCard key={post.id} post={post} locale={locale} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </>
  )
}
