import { createSharedPathnamesNavigation } from 'next-intl/navigation'
import { locales } from '@/i18n'

/**
 * Locale-aware navigation helpers. `usePathname` returns the pathname without
 * the locale prefix, and `router.replace(pathname, { locale })` switches
 * language by navigating to the other locale's URL.
 */
export const { Link, redirect, usePathname, useRouter } =
  createSharedPathnamesNavigation({ locales, localePrefix: 'as-needed' })
