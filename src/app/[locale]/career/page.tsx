import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Career } from "@/components/career";

export const metadata: Metadata = {
  title: "Career & Experience | S M SUJAN - Shopify App Developer",
  description:
    "Professional experience of S M SUJAN - Shopify App Developer & Full-Stack JavaScript Engineer with 3+ years building COD checkout, upsell, and abandoned-cart recovery apps. Work history at Normalize, OctiDev, DevSpike, and Freelance IT Lab.",
  keywords: [
    "S M SUJAN career",
    "S M SUJAN experience",
    "S M SUJAN work history",
    "Shopify App Developer experience",
    "Full-Stack Developer resume",
    "Shopify Developer experience",
    "React Developer experience",
    "JavaScript Developer portfolio",
    "Node.js Developer experience",
    "Software Engineer Bangladesh",
    "Mentoring and code review",
    "Normalize developer",
    "OctiDev developer",
    "DevSpike developer",
  ],
  openGraph: {
    title: "Career & Experience | S M SUJAN",
    description:
      "Professional journey of S M SUJAN - from Web Designer and Frontend Developer to Shopify App Developer & Full-Stack JavaScript Engineer building scalable systems.",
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
