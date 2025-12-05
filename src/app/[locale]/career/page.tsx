import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Career } from "@/components/career";

export const metadata: Metadata = {
  title: "Career & Experience | S M SUJAN - Full-Stack Developer",
  description:
    "Professional experience of S M SUJAN - Senior Full-Stack JavaScript Developer with expertise in Shopify App Development, Next.js, Remix.js, React, Node.js, and team leadership. Work history at Normalize, Octidev, DevSpike.",
  keywords: [
    "S M SUJAN career",
    "S M SUJAN experience",
    "S M SUJAN work history",
    "Senior Software Developer experience",
    "Full-Stack Developer resume",
    "Shopify Developer experience",
    "React Developer experience",
    "JavaScript Developer portfolio",
    "Node.js Developer experience",
    "Software Engineer Bangladesh",
    "Team Lead Developer",
    "Normalize developer",
    "Octidev developer",
    "DevSpike developer",
  ],
  openGraph: {
    title: "Career & Experience | S M SUJAN",
    description:
      "Professional journey of S M SUJAN - From Frontend Developer to Senior Full-Stack Engineer specializing in Shopify apps and scalable systems.",
    type: "profile",
  },
};

export default function CareerPage() {
  return (
    <div className="flex flex-col flex-1">
      <Section id="career" className="pb-24">
        <Career />
      </Section>
    </div>
  );
}
