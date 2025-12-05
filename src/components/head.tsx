import { type Metadata } from 'next'

// Structured Data for Person (JSON-LD) - Critical for name-based searches
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'S M SUJAN',
  alternateName: ['SM SUJAN', 'S M Sujan', 'Sujan', 'smsujan', 'sadif50'],
  url: 'https://smsujan.vercel.app',
  image: 'https://smsujan.vercel.app/assets/avatar.webp',
  jobTitle: 'Senior Full-Stack JavaScript Developer',
  worksFor: {
    '@type': 'Organization',
    name: 'Normalize'
  },
  description: 'Senior Full-Stack JavaScript Developer specializing in Shopify App Development, Next.js, Remix.js, React, Node.js, GraphQL, Prisma, and PostgreSQL. Expert in building scalable e-commerce solutions and backend systems. Based in Mymensingh, Bangladesh.',
  knowsAbout: [
    // Core Languages
    'JavaScript', 'TypeScript', 'ES6+', 'HTML5', 'CSS3',
    // Frontend Frameworks
    'React', 'React.js', 'Next.js', 'Remix.js', 'Vue.js', 'Nuxt.js', 'Svelte',
    // Backend & Runtime
    'Node.js', 'Express.js', 'Server-Side Rendering', 'API Development', 'REST API', 'Backend Engineering',
    // Databases & ORM
    'GraphQL', 'Apollo GraphQL', 'Prisma', 'Sequelize', 'PostgreSQL', 'MongoDB', 'Firebase', 'Database Design',
    // Shopify Ecosystem
    'Shopify App Development', 'Shopify Polaris', 'Shopify App Extensions', 'Shopify GraphQL API', 'Shopify Remix', 'E-commerce Development', 'Abandoned Cart Recovery',
    // DevOps & Tools
    'AWS S3', 'AWS Lambda', 'Vercel', 'Git', 'CI/CD', 'Jest', 'React Testing Library',
    // Soft Skills
    'Full-Stack Development', 'Frontend Development', 'Backend Development', 'Team Leadership', 'Code Review', 'Mentoring', 'System Architecture', 'Scalable Applications'
  ],
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Full-Stack Developer',
    occupationLocation: {
      '@type': 'Country',
      name: 'Bangladesh'
    },
    skills: 'JavaScript, TypeScript, React, Next.js, Remix.js, Node.js, Shopify App Development, GraphQL, Prisma, PostgreSQL'
  },
  sameAs: [
    'https://github.com/sadif50',
    'https://linkedin.com/in/sadif50',
    'https://x.com/sadif50'
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mymensingh',
    addressCountry: 'Bangladesh'
  }
}

// Professional Service Schema - Helps with expertise searches
const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'S M SUJAN - Full-Stack Development Services',
  description: 'Expert Full-Stack JavaScript development services specializing in Shopify apps, Next.js, Remix.js, React, Node.js, GraphQL, and scalable backend systems.',
  provider: {
    '@type': 'Person',
    name: 'S M SUJAN'
  },
  areaServed: 'Worldwide',
  serviceType: [
    'Shopify App Development',
    'Full-Stack Web Development',
    'React Development',
    'Next.js Development',
    'Node.js Backend Development',
    'GraphQL API Development',
    'E-commerce Solutions'
  ],
  url: 'https://smsujan.vercel.app'
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'S M SUJAN - Portfolio',
  alternateName: 'SM SUJAN Portfolio',
  url: 'https://smsujan.vercel.app',
  description: 'Official portfolio of S M SUJAN - Full-Stack JavaScript Developer & Shopify App Specialist',
  author: {
    '@type': 'Person',
    name: 'S M SUJAN'
  }
}

export function Head({ metadata }: { metadata: Metadata }) {
  // Handle title that can be string or object with default/template
  const getTitle = (): string => {
    if (!metadata.title) return "S M SUJAN | Portfolio";
    if (typeof metadata.title === "string") return metadata.title;
    if (typeof metadata.title === "object") {
      // Check for 'default' property and ensure it's a string
      const titleObj = metadata.title as {
        default?: string;
        template?: string;
      };
      if (titleObj.default && typeof titleObj.default === "string") {
        return titleObj.default;
      }
    }
    return "S M SUJAN | Portfolio";
  };

  const title = getTitle();
  const description = metadata.description?.toString() || "";

  return (
    <head>
      <title>{title}</title>
      <meta name="description" content={description} />

      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="author" content="S M SUJAN" />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta name="googlebot" content="index, follow" />
      <meta name="bingbot" content="index, follow" />

      {/* Name and expertise keywords for search engines */}
      <meta
        name="keywords"
        content="S M SUJAN, SM SUJAN, smsujan, sadif50, Full-Stack Developer Bangladesh, Shopify App Developer, Shopify Developer Bangladesh, JavaScript Developer Bangladesh, React Developer Bangladesh, Next.js Developer, Remix.js Developer, Node.js Developer Bangladesh, GraphQL Developer, Prisma Developer, PostgreSQL Developer, TypeScript Developer, Senior Software Developer Bangladesh, Web Developer Mymensingh, E-commerce Developer, Backend Developer Bangladesh, Frontend Developer Bangladesh, Hire Shopify Developer, Freelance JavaScript Developer Bangladesh"
      />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content="https://smsujan.vercel.app" />
      <meta property="og:site_name" content="S M SUJAN - Portfolio" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="bn_BD" />
      <link rel="canonical" href="https://smsujan.vercel.app" />
      <meta
        property="og:image"
        content="https://smsujan.vercel.app/opengraph-image.png"
      />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="S M SUJAN" />
      <meta property="og:image:type" content="image/png" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@sadif50" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta
        name="twitter:image"
        content="https://smsujan.vercel.app/opengraph-image.png"
      />
      <meta property="twitter:image:width" content="1200" />
      <meta property="twitter:image:height" content="630" />
      <meta property="twitter:image:alt" content="S M SUJAN" />
      <meta property="twitter:image:type" content="image/png" />

      <meta name="msapplication-TileColor" content="#000000" />
      <meta name="theme-color" content="#000000"></meta>

      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon-16x16.png"
      />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />
      <link rel="manifest" href="/site.webmanifest" />

      {/* Structured Data for SEO - Critical for name searches */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceSchema),
        }}
      />
    </head>
  );
}
