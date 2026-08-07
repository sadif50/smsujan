import type { Metadata } from 'next'
import { defaultLocale, locales } from '@/i18n'

/**
 * Canonical origin of the deployed site. Every absolute URL in metadata,
 * structured data, robots.txt and the sitemap derives from this.
 */
export const SITE_URL = 'https://smsujan.netlify.app'

export const SITE_NAME = 'S M SUJAN'

export const OG_IMAGE = `${SITE_URL}/opengraph-image.png`

/**
 * Adds the locale prefix to a path, mirroring the middleware's `as-needed`
 * strategy: the default locale stays unprefixed, others get `/<locale>`.
 */
export function withLocale(path: string, locale: string): string {
  if (locale === defaultLocale) return path
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`
}

/**
 * Canonical URL plus hreflang alternates for a locale-agnostic path,
 * e.g. `/career`. Every page sets these so no page canonicalises to another.
 */
export function localeAlternates(path: string, locale: string) {
  const languages: Record<string, string> = {}

  for (const supported of locales) {
    languages[supported] = absoluteUrl(withLocale(path, supported))
  }
  languages['x-default'] = absoluteUrl(withLocale(path, defaultLocale))

  return {
    canonical: absoluteUrl(withLocale(path, locale)),
    languages
  }
}

export const OG_LOCALES: Record<string, string> = {
  en: 'en_US',
  bn: 'bn_BD'
}

const TWITTER_HANDLE = '@sadif50'

function ogImages() {
  return [
    {
      url: OG_IMAGE,
      width: 1200,
      height: 630,
      alt: SITE_NAME,
      type: 'image/png'
    }
  ]
}

function ogLocaleFor(locale: string) {
  return {
    locale: OG_LOCALES[locale] ?? OG_LOCALES[defaultLocale]!,
    alternateLocale: Object.entries(OG_LOCALES)
      .filter(([code]) => code !== locale)
      .map(([, ogLocale]) => ogLocale)
  }
}

function twitterCard(title: string, description: string) {
  return {
    card: 'summary_large_image' as const,
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title,
    description,
    images: [OG_IMAGE]
  }
}

interface PageMetadataOptions {
  /** Locale-agnostic path, e.g. `/career`. */
  path: string
  locale: string
  title: string
  description: string
  keywords?: string[]
  ogType?: 'website' | 'profile'
  /** Skip the `%s | S M SUJAN` template when the title already carries it. */
  absoluteTitle?: boolean
}

/**
 * Full metadata for a page: canonical, hreflang, and complete Open Graph and
 * Twitter cards. Page-level `openGraph`/`twitter` objects replace the layout's
 * rather than merging into them, so every field has to be set here.
 */
export function pageMetadata({
  path,
  locale,
  title,
  description,
  keywords,
  ogType = 'website',
  absoluteTitle = false
}: PageMetadataOptions): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: localeAlternates(path, locale),
    openGraph: {
      title,
      description,
      type: ogType,
      url: absoluteUrl(withLocale(path, locale)),
      siteName: `${SITE_NAME} - Portfolio`,
      images: ogImages(),
      ...ogLocaleFor(locale)
    },
    twitter: twitterCard(title, description)
  }
}

interface ArticleMetadataOptions {
  path: string
  locale: string
  title: string
  description: string
  publishedTime: string
  authors: string[]
  tags: string[]
}

/** Same as `pageMetadata`, plus the Open Graph article fields. */
export function articleMetadata({
  path,
  locale,
  title,
  description,
  publishedTime,
  authors,
  tags
}: ArticleMetadataOptions): Metadata {
  return {
    title,
    description,
    keywords: tags,
    authors: authors.map((name) => ({ name })),
    alternates: localeAlternates(path, locale),
    openGraph: {
      title,
      description,
      type: 'article',
      url: absoluteUrl(withLocale(path, locale)),
      siteName: `${SITE_NAME} - Portfolio`,
      images: ogImages(),
      publishedTime,
      modifiedTime: publishedTime,
      authors,
      tags,
      ...ogLocaleFor(locale)
    },
    twitter: twitterCard(title, description)
  }
}
