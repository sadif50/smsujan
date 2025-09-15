'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { BlogCard } from './card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, X } from 'lucide-react'
import type { BlogPost } from '@/types'

interface BlogListProps {
  posts: BlogPost[]
  locale: string
}

export function BlogList({ posts, locale }: BlogListProps) {
  const t = useTranslations()
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Get all unique tags
  const allTags = Array.from(
    new Set(posts.flatMap((post) => post.tags))
  ).sort()

  // Filter posts by search query and selected tag
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesTag = selectedTag === null || post.tags.includes(selectedTag)
    
    return matchesSearch && matchesTag
  })

  // Separate featured and regular posts
  const featuredPosts = filteredPosts.filter((post) => post.featured)
  const regularPosts = filteredPosts.filter((post) => !post.featured)

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedTag(null)
  }

  return (
    <div className="space-y-8">
      {/* Search and Filter Controls */}
      <div className="space-y-6">
        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="text"
            placeholder={t('blog.search-placeholder') || 'Search blog posts...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Tag Filter */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{t('blog.tags')}</h3>
            {(selectedTag || searchQuery) && (
              <Button variant="outline" size="sm" onClick={clearFilters}>
                {t('blog.clear-filters') || 'Clear filters'}
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedTag === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedTag(null)}
            >
              {t('blog.all')} ({posts.length})
            </Button>
            {allTags.map((tag) => {
              const tagCount = posts.filter(post => post.tags.includes(tag)).length
              return (
                <Button
                  key={tag}
                  variant={selectedTag === tag ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTag(tag)}
                >
                  {tag} ({tagCount})
                </Button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            {searchQuery || selectedTag 
              ? (t('blog.no-results') || 'No posts found matching your criteria.')
              : t('blog.not-found')
            }
          </p>
          {(searchQuery || selectedTag) && (
            <Button variant="outline" className="mt-4" onClick={clearFilters}>
              {t('blog.clear-filters') || 'Clear filters'}
            </Button>
          )}
        </div>
      ) : (
        <>
          {/* Results summary */}
          {(searchQuery || selectedTag) && (
            <div className="text-sm text-muted-foreground">
              {filteredPosts.length === 1 
                ? (t('blog.one-result') || 'Found 1 post')
                : (t('blog.multiple-results', {count: filteredPosts.length}) || `Found ${filteredPosts.length} posts`)
              }
              {searchQuery && ` matching "${searchQuery}"`}
              {selectedTag && ` tagged with "${selectedTag}"`}
            </div>
          )}

          {/* Featured Posts */}
          {featuredPosts.length > 0 && !selectedTag && !searchQuery && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">{t('blog.featured')}</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {featuredPosts.map((post) => (
                  <BlogCard key={post.id} post={post} locale={locale} />
                ))}
              </div>
            </div>
          )}

          {/* Regular Posts */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">
              {selectedTag ? `${selectedTag} Posts` : 
               searchQuery ? 'Search Results' :
               t('blog.latest')}
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {(searchQuery || selectedTag ? filteredPosts : regularPosts).map((post) => (
                <BlogCard key={post.id} post={post} locale={locale} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}