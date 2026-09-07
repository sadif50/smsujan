'use client'

import { Link } from 'next-view-transitions'
import { useTranslations } from 'next-intl'
import type { BlogPost } from '@/types'
import { withLocale } from '@/lib/seo'
import { Chip } from '../sg/chip'
import { cn } from '@/lib/utils'

interface BlogCardProps {
  post: BlogPost
  locale: string
  className?: string
}

/** An article entry: date and reading time, the title, the standfirst. */
export function BlogCard({ post, locale, className }: BlogCardProps) {
  const t = useTranslations()

  const published = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(post.publishedAt))

  return (
    <article className={cn('flex', className)}>
      <Link
        href={withLocale(`/blog/${post.slug}`, locale)}
        className="panel panel-link flex flex-1 flex-col p-6"
      >
        <p className="mono flex flex-wrap items-center gap-x-2 text-[0.6875rem] text-sg-muted">
          <time dateTime={post.publishedAt}>{published}</time>
          <span aria-hidden="true">·</span>
          <span>
            {post.readTime} {t('blog.min-read')}
          </span>
          {post.featured && (
            <span className="text-sg-signal">· {t('blog.featured')}</span>
          )}
        </p>

        <h3 className="display mt-3 text-xl leading-snug text-sg-ink">
          {post.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-[0.875rem] leading-relaxed text-sg-muted">
          {post.excerpt}
        </p>

        {post.tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {post.tags.slice(0, 3).map((tag) => (
              <li key={tag}>
                <Chip>{tag}</Chip>
              </li>
            ))}
          </ul>
        )}
      </Link>
    </article>
  )
}
