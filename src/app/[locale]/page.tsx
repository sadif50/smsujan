import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { Hero } from "@/components/hero";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n";

const KEYWORDS = [
    // Name variations
    "S M SUJAN",
    "SM SUJAN",
    "S M Sujan",
    "smsujan",
    "sadif50",
    // Job titles
    "Software Engineer",
    "Full-Stack JavaScript Engineer",
    "Full-Stack Software Engineer",
    "SaaS Engineer",
    "Shopify App Developer",
    "Full-Stack Developer",
    "Software Developer",
    "Backend Developer",
    "Web Developer",
    // Shopify expertise
    "Shopify Developer",
    "Shopify App Development",
    "Shopify Remix Developer",
    "Shopify Polaris",
    "Shopify COD App",
    "Shopify Upsell App",
    "Shopify App Bridge",
    "Shopify Billing API",
    "SpeedCart",
    "BetterCOD",
    "E-commerce Developer",
    // Framework expertise
    "Next.js Developer",
    "Remix.js Developer",
    "React Developer",
    "React.js Developer",
    "Vue.js Developer",
    "Nuxt.js Developer",
    "Node.js Developer",
    // Tech expertise
    "JavaScript Developer",
    "TypeScript Developer",
    "GraphQL Developer",
    "Prisma Developer",
    "PostgreSQL Developer",
    "MongoDB Developer",
    "Express.js Developer",
    "API Developer",
    "REST API Developer",
    // Location-based
    "Multi-Tenant SaaS Developer",
    "SaaS Product Delivery",
    "Full-Stack Developer Bangladesh",
    "Shopify Developer Bangladesh",
    "React Developer Bangladesh",
    "Node.js Developer Bangladesh",
    "JavaScript Developer Bangladesh",
    "Software Engineer Dhaka",
    "Full-Stack Developer Dhaka",
    "Software Engineer Bangladesh",
    // Hiring intent
    "Hire Shopify Developer",
    "Hire Full-Stack Developer",
    "Hire React Developer",
    "Freelance JavaScript Developer",
    "Freelance Shopify Developer",
    // Skills
    "Team Lead Developer",
    "Backend Engineering",
    "Scalable Applications",
    "E-commerce Solutions",
    "Abandoned Cart Recovery Developer",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return pageMetadata({
    path: "/",
    locale,
    title: t("seo.home.title"),
    description: t("seo.home.description"),
    keywords: KEYWORDS,
    // The title already carries the full name, so skip the "| S M SUJAN"
    // template here.
    absoluteTitle: true,
  });
}

export default function Home() {
  return (
    <Section id="about">
      <Hero />
    </Section>
  );
}
