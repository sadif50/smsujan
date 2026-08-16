import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { BlogList } from '@/components/blog'
import { Section } from '@/components/ui/section'
import { BLOG_POSTS } from '@/data'
import type { Locale } from '@/i18n'
import { pageMetadata } from '@/lib/seo'

interface BlogPageProps {
  params: Promise<{ locale: Locale }>
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })

  return pageMetadata({
    path: '/blog',
    locale,
    title: t('seo.blog.title'),
    description: t('seo.blog.description'),
  })
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale })

  return (
    <Section id="blog">
      <div className="border-b border-tt-rule-strong pb-4">
        <h1 className="tt-display tt-display-glow tt-page-title text-[clamp(2.5rem,7.5vw,4.5rem)] ">
          {t('blog.title')}
        </h1>
        <p className="mt-2 max-w-[56ch] text-[0.8125rem] leading-relaxed text-tt-body">
          {t('blog.description')}
        </p>
      </div>

      <BlogList posts={BLOG_POSTS} locale={locale} />
    </Section>
  )
}
