import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { Loader } from "@/components/ui/loader";
import { Projects } from "@/components/projects";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n";

const KEYWORDS = [
    "S M SUJAN projects",
    "S M SUJAN portfolio",
    "SM SUJAN work",
    "SpeedCart Shopify app",
    "Shopify COD checkout app",
    "Shopify upsell app",
    "PodcastingBox",
    "Paperturn developer",
    "Shopify app portfolio",
    "React projects",
    "Next.js projects",
    "Node.js projects",
    "GraphQL projects",
    "Full-Stack portfolio",
    "JavaScript developer portfolio",
    "E-commerce projects",
    "Abandoned cart recovery app",
    "AI podcast platform",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return pageMetadata({
    path: "/projects",
    locale,
    title: t("seo.projects.title"),
    description: t("seo.projects.description"),
    keywords: KEYWORDS,
  });
}

export default function ProjectsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Section id="projects" className="pb-24">
        <Suspense fallback={<Loader />}>
          <Projects />
        </Suspense>
      </Section>
    </div>
  );
}
