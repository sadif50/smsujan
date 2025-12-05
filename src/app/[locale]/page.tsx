import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Hero } from "@/components/hero";

export const metadata: Metadata = {
  title: "S M SUJAN | Full-Stack JavaScript Developer & Shopify App Specialist",
  description:
    "S M SUJAN (SM SUJAN) - Senior Full-Stack JavaScript Developer specializing in Shopify App Development, Next.js, Remix.js, React, Node.js, GraphQL, Prisma, and PostgreSQL. Expert in building scalable e-commerce solutions and backend systems. Available for hire. Based in Mymensingh, Bangladesh.",
  keywords: [
    // Name variations
    "S M SUJAN",
    "SM SUJAN",
    "S M Sujan",
    "smsujan",
    "sadif50",
    // Job titles
    "Full-Stack Developer",
    "Full-Stack JavaScript Developer",
    "Senior Software Developer",
    "Frontend Developer",
    "Backend Developer",
    "Web Developer",
    // Shopify expertise
    "Shopify App Developer",
    "Shopify Developer",
    "Shopify App Development",
    "Shopify Remix Developer",
    "Shopify Polaris",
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
    "Full-Stack Developer Bangladesh",
    "Shopify Developer Bangladesh",
    "React Developer Bangladesh",
    "Node.js Developer Bangladesh",
    "JavaScript Developer Bangladesh",
    "Web Developer Mymensingh",
    "Senior Developer Bangladesh",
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
  ],
  openGraph: {
    title:
      "S M SUJAN | Full-Stack JavaScript Developer & Shopify App Specialist",
    description:
      "S M SUJAN - Senior Full-Stack JavaScript Developer specializing in Shopify apps, Next.js, Remix, React, and Node.js. Based in Bangladesh.",
    type: "website",
    siteName: "S M SUJAN - Portfolio",
    locale: "en_US",
    alternateLocale: "bn_BD",
  },
  twitter: {
    card: "summary_large_image",
    title: "S M SUJAN | Full-Stack JavaScript Developer",
    description:
      "Full-Stack JavaScript Developer & Shopify App Specialist based in Bangladesh.",
    creator: "@sadif50",
  },
  alternates: {
    canonical: "https://smsujan.vercel.app",
    languages: {
      en: "https://smsujan.vercel.app/en",
      bn: "https://smsujan.vercel.app/bn",
    },
  },
  other: {
    "google-site-verification": "6iL90yGWvfHlczFhkrW8H7rKSvuWsGDasWB_zY1WJr0",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Section id="about" className="pb-24">
        <Hero />
      </Section>
    </div>
  );
}
