import type { MetadataRoute } from 'next'
import { BLOG_POSTS } from '@/data'
import { locales } from '@/i18n'
import { absoluteUrl, withLocale } from '@/lib/seo'

/**
 * Lists the canonical URL of every page in every locale. Entries must never
 * redirect, so paths are locale-prefixed the same way the middleware serves
 * them (English unprefixed, Bengali under `/bn`).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const staticRoutes: Array<{
    path: string
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
    priority: number
  }> = [
    { path: '/', changeFrequency: 'monthly', priority: 1 },
    { path: '/projects', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/career', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.6 }
  ]

  const staticPages = staticRoutes.flatMap(
    ({ path, changeFrequency, priority }) =>
      locales.map((locale) => ({
        url: absoluteUrl(withLocale(path, locale)),
        lastModified,
        changeFrequency,
        // Slightly favour the primary language of each page.
        priority: locale === 'en' ? priority : priority - 0.1
      }))
  )

  const blogPages = BLOG_POSTS.flatMap((post) =>
    locales.map((locale) => ({
      url: absoluteUrl(withLocale(`/blog/${post.slug}`, locale)),
      lastModified: new Date(post.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: locale === 'en' ? 0.7 : 0.6
    }))
  )

  return [...staticPages, ...blogPages]
}
