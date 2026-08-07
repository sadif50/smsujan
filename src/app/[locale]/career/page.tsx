import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { Career } from "@/components/career";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n";

const KEYWORDS = [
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
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return pageMetadata({
    path: "/career",
    locale,
    title: t("seo.career.title"),
    description: t("seo.career.description"),
    keywords: KEYWORDS,
    ogType: "profile",
  });
}

export default function CareerPage() {
  return (
    <div className="flex flex-col flex-1">
      <Section id="career" className="pb-24">
        <Career />
      </Section>
    </div>
  );
}
