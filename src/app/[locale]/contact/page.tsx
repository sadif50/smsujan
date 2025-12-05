import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Contact } from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact | S M SUJAN",
  description:
    "Get in touch with S M SUJAN - Full-Stack JavaScript Developer & Shopify App Specialist. Available for freelance projects, collaborations, and job opportunities.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1">
      <Section id="contact" className="pb-24">
        <Contact />
      </Section>
    </div>
  );
}
