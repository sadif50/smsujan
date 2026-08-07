import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { BlogPostComponent } from '@/components/blog'
import { ArticleStructuredData } from '@/components/structured-data'
import { Section } from '@/components/ui/section'
import { BLOG_POSTS } from '@/data'
import type { Locale } from '@/i18n'
import { articleMetadata } from '@/lib/seo'

interface BlogPostPageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

// NOTE: no `generateStaticParams` here on purpose. Prerendering this route
// statically conflicts with next-intl's server APIs (they read `headers`),
// which made every blog post return a 500. The rest of the app is
// server-rendered on demand, so this route follows suit.

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
      robots: { index: false, follow: true },
    };
  }

  return articleMetadata({
    path: `/blog/${post.slug}`,
    locale,
    title: post.title,
    description: post.excerpt,
    publishedTime: post.publishedAt,
    authors: [post.author],
    tags: post.tags,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug, locale } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Find related posts based on shared tags
  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id) // Exclude current post
    .filter((p) => p.tags.some((tag) => post.tags.includes(tag))) // Posts with shared tags
    .sort((a, b) => {
      // Sort by number of shared tags (descending) and then by date (descending)
      const aSharedTags = a.tags.filter((tag) =>
        post.tags.includes(tag)
      ).length;
      const bSharedTags = b.tags.filter((tag) =>
        post.tags.includes(tag)
      ).length;
      if (aSharedTags !== bSharedTags) {
        return bSharedTags - aSharedTags;
      }
      return (
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    })
    .slice(0, 3); // Limit to 3 related posts

  return (
    <Section className="w-full max-w-4xl">
      <ArticleStructuredData post={post} locale={locale} />
      <BlogPostComponent
        post={post}
        locale={locale}
        relatedPosts={relatedPosts}
      />
    </Section>
  );
}