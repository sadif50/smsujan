import { Link } from 'next-view-transitions'
import { useLocale, useTranslations } from 'next-intl'
import { data, getNavItems } from '@/constants'
import { withLocale } from '@/lib/seo'

export function Footer() {
  const { avatar } = data
  const year = new Date().getFullYear()
  const locale = useLocale()
  const t = useTranslations()
  const navItems = getNavItems(t)

  return (
    <footer className='footer flex justify-center items-center w-full mx-auto md:max-w-3xl'>
      <div className='w-full mx-auto md:flex md:items-center md:justify-between text-sm font-medium text-neutral-700 dark:text-neutral-300'>
        <p>
          © {year}
          <span className='ms-2 me-2'>•</span>
          <a
            href="https://www.linkedin.com/in/sadif50"
            target='_blank'
            rel='noopener noreferrer'
            className='hover:underline hover:underline-offset-4'
          >
            {avatar.name}
          </a>
          <span className='ms-2 me-2'>—</span>
          {t('footer.copyrights')}
        </p>

        <div className='flex flex-wrap items-center pt-2 md:pt-0'>
          {navItems.map((link, index) => (
            <div key={link.label}>
              <Link
                key={link.label}
                aria-label={link.label}
                href={withLocale(link.url, locale)}
                className='hover:underline hover:underline-offset-4'
              >
                {link.title}
              </Link>
              {index < navItems.length - 1 && <span className='mx-2'>|</span>}
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
