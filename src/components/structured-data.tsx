import { SITE_URL, SITE_NAME, OG_IMAGE, absoluteUrl, withLocale } from '@/lib/seo'
import type { BlogPost } from '@/types'

function JsonLd({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// Person schema — the key signal for name-based searches ("S M SUJAN").
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'S M SUJAN',
  alternateName: ['SM SUJAN', 'S M Sujan', 'Sujan', 'smsujan', 'sadif50'],
  url: SITE_URL,
  image: `${SITE_URL}/assets/avatar.webp`,
  jobTitle: 'Software Engineer — Full-Stack JavaScript & SaaS Product Delivery',
  knowsLanguage: ['en', 'bn'],
  worksFor: {
    '@type': 'Organization',
    name: 'Normalize',
    url: 'https://usenormalize.com'
  },
  description:
    'Software Engineer specialising in full-stack JavaScript and multi-tenant SaaS product delivery. 5+ years in software, including 3+ years building and maintaining commercial SaaS in production: two products live on the Shopify App Store — one with a 5-star merchant rating — covering subscription billing, tenant onboarding, webhook reliability, and customer-facing analytics. Built with React, Next.js, Remix, Node.js, GraphQL, Prisma, and PostgreSQL. Based in Dhaka, Bangladesh.',
  knowsAbout: [
    // Core Languages
    'JavaScript', 'TypeScript', 'ES6+', 'HTML5', 'CSS3',
    // Frontend Frameworks
    'React', 'React.js', 'Next.js', 'Remix.js', 'Vue.js', 'Nuxt.js', 'Tailwind CSS', 'Ant Design',
    // Backend & Runtime
    'Node.js', 'Express.js', 'Server-Side Rendering', 'API Development', 'REST API', 'Backend Engineering', 'Queue-based Webhook Processing', 'Puppeteer',
    // Databases & ORM
    'GraphQL', 'Apollo GraphQL', 'Prisma', 'Sequelize', 'PostgreSQL', 'MongoDB', 'MySQL', 'Firebase', 'Database Design',
    // Shopify Ecosystem
    'Shopify App Development', 'Shopify Polaris', 'Shopify App Extensions', 'Shopify Admin GraphQL API', 'Shopify App Bridge', 'Shopify Billing API', 'Shopify Remix', 'E-commerce Development', 'Abandoned Cart Recovery', 'Cash on Delivery Checkout', 'Upsell Apps', 'Returns Management',
    // AI Integration
    'LLM API Integration', 'Text-to-Speech APIs', 'AI-Integrated Products',
    // DevOps & Tools
    'AWS S3', 'AWS Lambda', 'Vercel', 'Netlify', 'Git', 'CI/CD', 'Jest', 'React Testing Library',
    // SaaS delivery
    'Multi-Tenant SaaS', 'SaaS Product Delivery', 'Subscription Billing', 'Tenant Onboarding', 'OAuth 2.0', 'JWT Authentication', 'Idempotency', 'Customer-Facing Analytics',
    // Ways of working
    'Full-Stack Development', 'Frontend Development', 'Backend Development', 'Code Review', 'Mentoring', 'Technical Interviewing', 'System Architecture', 'Scalable Applications', 'Agile Delivery', 'Requirements Breakdown', 'Async Remote Collaboration'
  ],
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Software Engineer',
    occupationLocation: {
      '@type': 'Country',
      name: 'Bangladesh'
    },
    skills:
      'JavaScript, TypeScript, React, Next.js, Remix.js, Node.js, Express.js, GraphQL, REST APIs, Prisma, Sequelize, PostgreSQL, MongoDB, multi-tenant SaaS architecture, OAuth 2.0, JWT, queue-based async processing, Jest, React Testing Library'
  },
  sameAs: [
    'https://github.com/sadif50',
    'https://linkedin.com/in/sadif50',
    'https://x.com/sadif50'
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'BD'
  }
}

// Helps surface the portfolio for expertise and hiring-intent searches.
const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#service`,
  name: 'S M SUJAN - Full-Stack JavaScript & SaaS Product Development',
  description:
    'Full-stack JavaScript and multi-tenant SaaS product delivery: subscription billing, tenant onboarding, webhook reliability, customer-facing analytics, and scalable backends with React, Next.js, Remix, Node.js, GraphQL, Prisma, and PostgreSQL.',
  provider: { '@id': `${SITE_URL}/#person` },
  areaServed: 'Worldwide',
  serviceType: [
    'SaaS Product Development',
    'Multi-Tenant Application Development',
    'Full-Stack Web Development',
    'Shopify App Development',
    'React Development',
    'Next.js Development',
    'Node.js Backend Development',
    'GraphQL API Development',
    'E-commerce Solutions'
  ],
  url: SITE_URL
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: `${SITE_NAME} - Portfolio`,
  alternateName: 'SM SUJAN Portfolio',
  url: SITE_URL,
  inLanguage: ['en', 'bn'],
  description:
    'Official portfolio of S M SUJAN - Software Engineer, full-stack JavaScript and SaaS product delivery',
  author: { '@id': `${SITE_URL}/#person` },
  publisher: { '@id': `${SITE_URL}/#person` }
}

export function SiteStructuredData() {
  return (
    <>
      <JsonLd schema={personSchema} />
      <JsonLd schema={websiteSchema} />
      <JsonLd schema={professionalServiceSchema} />
    </>
  )
}

/** BlogPosting + breadcrumbs, so articles can surface as rich results. */
export function ArticleStructuredData({
  post,
  locale
}: {
  post: BlogPost
  locale: string
}) {
  const url = absoluteUrl(withLocale(`/blog/${post.slug}`, locale))

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: OG_IMAGE,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { '@id': `${SITE_URL}/#person` },
    publisher: { '@id': `${SITE_URL}/#person` },
    keywords: post.tags.join(', '),
    articleSection: post.tags[0],
    timeRequired: `PT${post.readTime}M`,
    inLanguage: locale,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    },
    url
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_NAME,
        item: absoluteUrl(withLocale('/', locale))
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: absoluteUrl(withLocale('/blog', locale))
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: url
      }
    ]
  }

  return (
    <>
      <JsonLd schema={articleSchema} />
      <JsonLd schema={breadcrumbSchema} />
    </>
  )
}
