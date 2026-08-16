'use client'

import { Link } from 'next-view-transitions'
import { useTranslations } from 'next-intl'
import type { BlogPost } from '@/types'
import { withLocale } from '@/lib/seo'
import { PAGES } from '@/constants'
import { cn } from '@/lib/utils'

/** Articles are addressed as subpages of magazine 400, by their stable id. */
export function pageForPost(post: BlogPost): number {
  return PAGES.blog + Number(post.id)
}

interface BlogCardProps {
  post: BlogPost
  locale: string
  className?: string
}

/**
 * An article entry, set as a teletext content card: a field header carrying
 * the title and its page address, then the standfirst and the tags.
 */
export function BlogCard({ post, locale, className }: BlogCardProps) {
  const t = useTranslations()

  const published = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(post.publishedAt))

  return (
    <article className={cn('tt-panel flex flex-col', className)}>
      <h3
        className={cn(
          'tt-bar',
          post.featured ? 'tt-bar-magenta' : 'tt-bar-cyan'
        )}
      >
        <span className="min-w-0 truncate">
          {post.featured ? t('blog.featured') : t('blog.article')}
        </span>
        <span className="tt-display tt-display-latin shrink-0 text-base leading-none sm:text-lg">
          {pageForPost(post)}
        </span>
      </h3>

      <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
        <Link
          href={withLocale(`/blog/${post.slug}`, locale)}
          className="group block"
        >
          <h4 className="text-sm font-bold uppercase leading-snug tracking-[0.03em] text-tt-headline group-hover:bg-tt-field-yellow group-hover:text-tt-ground">
            {post.title}
          </h4>
        </Link>

        <p className="line-clamp-3 text-[0.8125rem] leading-relaxed text-tt-body">
          {post.excerpt}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-tt-rule pt-2.5">
          <time
            dateTime={post.publishedAt}
            className="tt-row font-bold text-tt-data"
          >
            {published}
          </time>
          <span className="text-[0.625rem] uppercase tracking-[0.1em] text-tt-dim">
            {post.readTime} {t('blog.min-read')}
          </span>
          <Link
            href={withLocale(`/blog/${post.slug}`, locale)}
            className="ms-auto inline-flex items-center gap-1.5 border border-tt-rule-strong px-2 py-1 text-[0.625rem] font-bold uppercase tracking-[0.1em] text-tt-body transition-colors hover:bg-tt-body hover:text-tt-ground"
          >
            {t('blog.read-more')}
            <span aria-hidden="true">&gt;</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
