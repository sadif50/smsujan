import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { BlogList } from '@/components/blog'
import { Section } from '@/components/ui/section'
import { SectionHeading } from '@/components/sg/section-heading'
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
      <SectionHeading
        as="h1"
        index="04"
        label={t('header.blog.title')}
        title={t('blog.title')}
        standfirst={t('blog.description')}
      />

      <BlogList posts={BLOG_POSTS} locale={locale} />
    </Section>
  )
}
