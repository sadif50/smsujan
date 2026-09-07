import { AVATAR, LINKS } from '@/data'
import type { AvatarProps, LinksProps, TranslateProps } from '@/types'

export const data = {
  avatar: AVATAR as AvatarProps,
  links: LINKS as LinksProps[]
}

export interface NavItem {
  title: string
  label: string
  url: string
  /** The two-digit index the section is filed under across the site. */
  index: string
}

/**
 * The site's five sections, in reading order. The index is not decoration:
 * the same number labels the section in the header, in its own heading, and
 * in the footer, so a reader always knows which of five places they are in.
 */
export const getNavItems = (t: TranslateProps): NavItem[] => [
  {
    title: t('header.about.title'),
    label: t('header.about.label'),
    url: '/',
    index: '01'
  },
  {
    title: t('header.career.title'),
    label: t('header.career.label'),
    url: '/career',
    index: '02'
  },
  {
    title: t('header.projects.title'),
    label: t('header.projects.label'),
    url: '/projects',
    index: '03'
  },
  {
    title: t('header.blog.title'),
    label: t('header.blog.label'),
    url: '/blog',
    index: '04'
  },
  {
    title: t('header.contact.title'),
    label: t('header.contact.label'),
    url: '/contact',
    index: '05'
  }
]

/** The CV. The one link the whole site is pointed at. */
export const CV_URL =
  'https://drive.google.com/file/d/1LSFQacWEFmTYxxvdEi8Bh5t4D2jZepMt/view?usp=sharing'

export const EMAIL = 'smsujon50@gmail.com'
