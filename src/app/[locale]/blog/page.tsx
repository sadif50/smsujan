import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { BlogList } from '@/components/blog'
import { Section } from '@/components/ui/section'
import { BLOG_POSTS } from '@/data'
import type { Locale } from '@/i18n'
import { pageMetadata } from '@/lib/seo'

interface BlogPageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return pageMetadata({
    path: "/blog",
    locale,
    title: t("seo.blog.title"),
    description: t("seo.blog.description"),
  });
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <Section className="w-full max-w-6xl">
      <div className="space-y-8">
        {/* Page Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">{t("blog.title")}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("blog.description")}
          </p>
        </div>

        {/* Blog Posts */}
        <BlogList posts={BLOG_POSTS} locale={locale} />
      </div>
    </Section>
  );
}