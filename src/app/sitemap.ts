import type { MetadataRoute } from 'next'
import { BLOG_POSTS } from '@/data'

const BASE_URL = 'https://smsujan.vercel.app'
const locales = ['en', 'bn']

export default function sitemap(): MetadataRoute.Sitemap {
  // Generate URLs for both locales
  const staticRoutes = ['', '/career', '/projects', '/contact', '/blog']
  
  const staticPages = staticRoutes.flatMap((route) => 
    locales.map((locale) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === '/blog' ? 'weekly' as const : 'monthly' as const,
      priority: route === '' ? 1 : route === '/blog' ? 0.9 : 0.8
    }))
  )

  // Add root URL redirect
  const rootPage = {
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 1
  }

  const blogPages = BLOG_POSTS.flatMap((post) =>
    locales.map((locale) => ({
      url: `${BASE_URL}/${locale}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7
    }))
  )

  return [rootPage, ...staticPages, ...blogPages]
}
