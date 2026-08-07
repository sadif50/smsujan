import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { Contact } from "@/components/contact";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return pageMetadata({
    path: "/contact",
    locale,
    title: t("seo.contact.title"),
    description: t("seo.contact.description"),
    keywords: [
      "contact S M SUJAN",
      "hire Shopify app developer",
      "hire full-stack JavaScript developer",
      "freelance Shopify developer Bangladesh",
    ],
  });
}

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1">
      <Section id="contact" className="pb-24">
        <Contact />
      </Section>
    </div>
  );
}
