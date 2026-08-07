'use client'

import { Link } from 'next-view-transitions'
import { useTranslations } from 'next-intl'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { BlogPost } from '@/types'
import { withLocale } from '@/lib/seo'
import { formatDistanceToNow } from 'date-fns'

interface BlogCardProps {
  post: BlogPost
  locale: string
}

export function BlogCard({ post, locale }: BlogCardProps) {
  const t = useTranslations()
  
  const formattedDate = formatDistanceToNow(new Date(post.publishedAt), { 
    addSuffix: true 
  })

  return (
    <Link
      href={withLocale(`/blog/${post.slug}`, locale)}
      className="block group"
    >
      <Card className="h-full hover:shadow-lg transition-shadow duration-300 group-hover:border-primary/50">
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{formattedDate}</span>
              <span>•</span>
              <span>{post.readTime} {t('blog.min-read')}</span>
            </div>
            {post.featured && (
              <Badge variant="secondary" className="text-xs">
                {t('blog.featured')}
              </Badge>
            )}
          </div>
          <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
          <CardDescription className="line-clamp-3">
            {post.excerpt}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {post.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{post.tags.length - 3}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}