'use client'

import { useEffect, useState } from 'react'
import { Link } from 'next-view-transitions'
import { useTranslations } from 'next-intl'
import { BlogCard } from './card'
import { Chip } from '../sg/chip'
import { ActionLink } from '../sg/action'
import type { BlogPost } from '@/types'
import { withLocale } from '@/lib/seo'

interface BlogPostProps {
  post: BlogPost
  locale: string
  relatedPosts?: BlogPost[]
}

/**
 * A single article page.
 *
 * The one surface where somebody reads several hundred words in a row, so the
 * measure narrows to a reading column and the display voice steps back. A
 * progress rule at the very top of the viewport is the only chrome.
 */
export function BlogPostComponent({
  post,
  locale,
  relatedPosts = [],
}: BlogPostProps) {
  const t = useTranslations()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function update() {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setProgress(
        docHeight <= 0
          ? 0
          : Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)),
      )
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const published = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(post.publishedAt))

  // Every post opens with an `# H1` repeating its own title, which the page
  // header already sets. Rendering both duplicated the headline on screen and
  // gave the document two H1s.
  const body = post.content.replace(/^#\s+.*\r?\n+/, '')
  const html = convertMarkdownToHtml(body)

  return (
    <>
      {/* How far through the article the reader is. */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[55] h-0.5 bg-transparent"
      >
        <div
          className="h-full bg-sg-signal transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="mx-auto flex w-full max-w-3xl flex-col gap-10">
        <div>
          <ActionLink href={withLocale('/blog', locale)} variant="ghost">
            ← {t('blog.back-to-blog')}
          </ActionLink>
        </div>

        <header className="flex flex-col gap-5">
          <p className="mono flex flex-wrap items-center gap-x-2 text-xs text-sg-muted">
            <time dateTime={post.publishedAt}>{published}</time>
            <span aria-hidden="true">·</span>
            <span>
              {post.readTime} {t('blog.min-read')}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t('blog.by')} {post.author}
            </span>
            {post.featured && (
              <span className="text-sg-signal">· {t('blog.featured')}</span>
            )}
          </p>

          <h1 className="display text-[clamp(2rem,5.5vw,3.5rem)] text-sg-ink">
            {post.title}
          </h1>

          <p className="max-w-[62ch] text-lg leading-relaxed text-sg-muted">
            {post.excerpt}
          </p>

          {post.tags.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Chip>{tag}</Chip>
                </li>
              ))}
            </ul>
          )}

          <hr className="border-sg-line" />
        </header>

        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

        {relatedPosts.length > 0 && (
          <section className="mt-8 flex flex-col gap-6 border-t border-sg-line pt-10">
            <h2 className="eyebrow text-sg-muted">{t('blog.related-posts')}</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {relatedPosts.slice(0, 2).map((related) => (
                <li key={related.id} className="flex">
                  <BlogCard post={related} locale={locale} className="flex-1" />
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  )
}

/**
 * The posts are authored as markdown strings in `src/data`. This is the same
 * conversion the previous build used, kept intact — the redesign changes how
 * the result is set, not what the articles say.
 */
function convertMarkdownToHtml(markdown: string) {
  return markdown
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^# (.*$)/gm, '<h1>$1</h1>')
    .replace(
      /```([a-z]*)\n([\s\S]*?)```/g,
      '<pre><code class="language-$1">$2</code></pre>',
    )
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    )
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
    .replace(/^\d+\. (.*$)/gm, '<li>$1</li>')
    .replace(/^> (.*$)/gm, '<blockquote>$1</blockquote>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^(?!<[h1-6]|<pre|<ul|<ol|<li|<blockquote)(.+)/gm, '<p>$1</p>')
    .replace(/<p><\/p>/g, '')
    .replace(/<p>(<h[1-6]>.*?<\/h[1-6]>)<\/p>/g, '$1')
    .replace(/<p>(<pre>.*?<\/pre>)<\/p>/g, '$1')
    .replace(/<p>(<ul>.*?<\/ul>)<\/p>/g, '$1')
    .replace(/<p>(<ol>.*?<\/ol>)<\/p>/g, '$1')
    .replace(/<p>(<blockquote>.*?<\/blockquote>)<\/p>/g, '$1')
    .replace(/<\/ul>\s*<ul>/g, '')
    .replace(/<\/ol>\s*<ol>/g, '')
}
