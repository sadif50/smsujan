'use client'

import { useEffect, useState } from 'react'
import { Link } from 'next-view-transitions'
import { useTranslations } from 'next-intl'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { BlogCard } from './card'
import type { BlogPost } from '@/types'
import { withLocale } from '@/lib/seo'

interface BlogPostProps {
  post: BlogPost
  locale: string
  relatedPosts?: BlogPost[]
}

export function BlogPostComponent({ post, locale, relatedPosts = [] }: BlogPostProps) {
  const t = useTranslations()
  const [readingProgress, setReadingProgress] = useState(0)
  
  useEffect(() => {
    const updateReadingProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrollTop / docHeight) * 100
      setReadingProgress(Math.min(100, Math.max(0, progress)))
    }

    window.addEventListener('scroll', updateReadingProgress)
    return () => window.removeEventListener('scroll', updateReadingProgress)
  }, [])
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Enhanced markdown-to-HTML conversion
  const convertMarkdownToHtml = (markdown: string) => {
    return markdown
      // Headers (must be first to avoid conflicts)
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      // Code blocks (before inline code)
      .replace(/```([a-z]*)\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>')
      // Inline code
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      // Bold and italic (before links)
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      // Unordered lists
      .replace(/^- (.*$)/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
      // Ordered lists
      .replace(/^\d+\. (.*$)/gm, '<li>$1</li>')
      // Blockquotes
      .replace(/^> (.*$)/gm, '<blockquote>$1</blockquote>')
      // Line breaks and paragraphs
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>')
      // Wrap content in paragraphs (avoid wrapping headers, lists, code blocks)
      .replace(/^(?!<[h1-6]|<pre|<ul|<ol|<li|<blockquote)(.+)/gm, '<p>$1</p>')
      // Clean up empty paragraphs and fix nesting
      .replace(/<p><\/p>/g, '')
      .replace(/<p>(<h[1-6]>.*?<\/h[1-6]>)<\/p>/g, '$1')
      .replace(/<p>(<pre>.*?<\/pre>)<\/p>/g, '$1')
      .replace(/<p>(<ul>.*?<\/ul>)<\/p>/g, '$1')
      .replace(/<p>(<ol>.*?<\/ol>)<\/p>/g, '$1')
      .replace(/<p>(<blockquote>.*?<\/blockquote>)<\/p>/g, '$1')
      // Fix multiple consecutive list items
      .replace(/<\/ul>\s*<ul>/g, '')
      .replace(/<\/ol>\s*<ol>/g, '')
  }

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-muted z-50">
        <div 
          className="h-full bg-primary transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>
      
      <article className="max-w-4xl mx-auto">
      {/* Back Button */}
      <div className="mb-8">
        <Button variant="ghost" asChild className="p-0 h-auto">
          <Link href={withLocale('/blog', locale)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            {t('blog.back-to-blog')}
          </Link>
        </Button>
      </div>

      {/* Post Header */}
      <header className="space-y-6 mb-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            {post.title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            {post.excerpt}
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground border-t border-b py-4">
          <span>
            {t('blog.published')} {formatDate(post.publishedAt)}
          </span>
          <span>•</span>
          <span>
            {t('blog.by')} {post.author}
          </span>
          <span>•</span>
          <span>
            {post.readTime} {t('blog.min-read')}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </header>

      {/* Post Content */}
      <div 
        className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-pre:bg-muted prose-pre:border prose-pre:p-4 prose-pre:rounded-lg prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
        dangerouslySetInnerHTML={{ 
          __html: convertMarkdownToHtml(post.content)
        }}
      />

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="mt-16 pt-8 border-t">
          <h2 className="text-2xl font-bold mb-8">
            {t('blog.related-posts') || 'Related Posts'}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.slice(0, 3).map((relatedPost) => (
              <BlogCard key={relatedPost.id} post={relatedPost} locale={locale} />
            ))}
          </div>
        </div>
      )}
    </article>
    </>
  )
}