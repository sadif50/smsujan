import { AVATAR, LINKS } from '@/data'
import type { AvatarProps, LinksProps, TranslateProps } from '@/types'

export const data = {
  avatar: AVATAR as AvatarProps,
  links: LINKS as LinksProps[]
}

/**
 * The service's page map.
 *
 * Teletext addresses everything by a three-digit number, grouped into
 * magazines by the hundred. That is the whole navigation model here: each
 * route owns a magazine, and its subpages are the items inside it — 201..204
 * are the four employers, 401..406 the six articles. The number is not
 * decoration; it is typed into the page-jump field and it is what the
 * index rows link by.
 */
export const PAGES = {
  profile: 100,
  career: 200,
  projects: 300,
  blog: 400,
  contact: 500,
  notFound: 404
} as const

/** Subpage number for the nth item of a magazine (1-indexed). */
export function subpage(magazine: number, index: number): number {
  return magazine + index
}

export interface NavItem {
  title: string
  label: string
  url: string
  page: number
}

export const getNavItems = (t: TranslateProps): NavItem[] => [
  {
    title: t('header.about.title'),
    label: t('header.about.label'),
    url: '/',
    page: PAGES.profile
  },
  {
    title: t('header.career.title'),
    label: t('header.career.label'),
    url: '/career',
    page: PAGES.career
  },
  {
    title: t('header.projects.title'),
    label: t('header.projects.label'),
    url: '/projects',
    page: PAGES.projects
  },
  {
    title: t('header.blog.title'),
    label: t('header.blog.label'),
    url: '/blog',
    page: PAGES.blog
  },
  {
    title: t('header.contact.title'),
    label: t('header.contact.label'),
    url: '/contact',
    page: PAGES.contact
  }
]

/** Resolves a typed three-digit code to a route, or null when off-service. */
export function routeForPage(code: number): string | null {
  if (code >= PAGES.profile && code < PAGES.career) return '/'
  if (code >= PAGES.career && code < PAGES.projects) return '/career'
  if (code >= PAGES.projects && code < PAGES.blog) return '/projects'
  if (code >= PAGES.blog && code < PAGES.contact) return '/blog'
  if (code >= PAGES.contact && code < 600) return '/contact'
  return null
}

/** The CV. The one link the whole service is pointed at. */
export const CV_URL =
  'https://drive.google.com/file/d/1LSFQacWEFmTYxxvdEi8Bh5t4D2jZepMt/view?usp=sharing'

export const EMAIL = 'smsujon50@gmail.com'
