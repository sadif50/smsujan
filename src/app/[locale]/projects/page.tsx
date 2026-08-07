import type { Metadata } from "next";
import { Suspense } from "react";
import { Section } from "@/components/ui/section";
import { Loader } from "@/components/ui/loader";
import { Projects } from "@/components/projects";

export const metadata: Metadata = {
  title: "Projects & Portfolio | S M SUJAN - Shopify App Developer",
  description:
    "Portfolio of S M SUJAN showcasing Shopify apps (SpeedCart, COD checkout & upsell), a lead-collection platform, AI platforms (PodcastingBox), flipbook systems (Paperturn), and full-stack web applications built with Remix.js, Next.js, React, Node.js, GraphQL, and Prisma.",
  keywords: [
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
  ],
  openGraph: {
    title: "Projects & Portfolio | S M SUJAN",
    description:
      "Explore projects by S M SUJAN - Shopify apps, AI platforms, and full-stack web applications.",
    type: "website",
  },
};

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
