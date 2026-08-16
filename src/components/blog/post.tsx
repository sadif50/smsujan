'use client'

import { useEffect, useState } from 'react'
import { Link } from 'next-view-transitions'
import { useTranslations } from 'next-intl'
import { BlogCard, pageForPost } from './card'
import { RuleLabel } from '../tt/panel'
import type { BlogPost } from '@/types'
import { withLocale } from '@/lib/seo'
import { cn } from '@/lib/utils'

interface BlogPostProps {
  post: BlogPost
  locale: string
  relatedPosts?: BlogPost[]
}

/**
 * A single article page.
 *
 * The lattice deliberately relaxes here: this is the one surface where
 * somebody reads several hundred words in a row, so the measure opens to 68ch
 * and the prose sets in the reading face. Everything around it — the header
 * bar, the page address, the tag keys — stays on the grid.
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
      {/* The transmission progress through this page. */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[55] h-0.5 bg-transparent"
      >
        <div
          className="h-full bg-tt-field-yellow transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="mx-auto flex w-full max-w-4xl flex-col gap-4 sm:gap-5">
        <Link
          href={withLocale('/blog', locale)}
          className="inline-flex w-fit items-center gap-2 border border-tt-rule-strong px-2.5 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-tt-body transition-colors hover:bg-tt-body hover:text-tt-ground"
        >
          <span aria-hidden="true">&lt;&lt;</span>
          {t('blog.back-to-blog')}
        </Link>

        {/* The status and address ride in the region's own field bar, the way
 a teletext content card carries them — not as a label floating
 above the headline. */}
        <header className="tt-panel">
          <div
            className={cn(
              'tt-bar',
              post.featured ? 'tt-bar-magenta' : 'tt-bar-cyan',
            )}
          >
            <span className="min-w-0 truncate">
              {post.featured ? t('blog.featured') : t('blog.article')}
            </span>
            <span className="tt-display tt-display-latin shrink-0 text-base leading-none sm:text-xl">
              {pageForPost(post)}
            </span>
          </div>

          <div className="p-3 sm:p-4">
            <h1 className="tt-display tt-display-glow tt-page-title text-[clamp(2rem,6vw,3.25rem)] ">
              {post.title}
            </h1>

            <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed text-tt-body">
              {post.excerpt}
            </p>

            <dl className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-tt-rule pt-3 text-[0.6875rem] uppercase tracking-[0.08em]">
              <div className="flex gap-2">
                <dt className="text-tt-dim">{t('blog.published')}</dt>
                <dd className="font-bold text-tt-data">
                  <time dateTime={post.publishedAt}>{published}</time>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-tt-dim">{t('blog.by')}</dt>
                <dd className="font-bold text-tt-body">{post.author}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="sr-only">{t('blog.reading-time')}</dt>
                <dd className="font-bold text-tt-body">
                  {post.readTime} {t('blog.min-read')}
                </dd>
              </div>
            </dl>

            {post.tags.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-tt-rule px-1.5 py-1 text-[0.625rem] font-bold uppercase leading-none tracking-[0.06em] text-tt-body"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>

        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

        {relatedPosts.length > 0 && (
          <section className="mt-6 flex flex-col gap-3 border-t border-tt-rule-strong pt-6">
            <RuleLabel tone="feature">{t('blog.related-posts')}</RuleLabel>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.slice(0, 3).map((related) => (
                <BlogCard key={related.id} post={related} locale={locale} />
              ))}
            </div>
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
