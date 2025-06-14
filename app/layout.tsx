import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import defaultMetadata from './metadata';

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="canonical" href="https://smsujan.com" />
        <meta name="theme-color" content="#4F46E5" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gradient`}
      >
        <Script
          id="schema-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "S M Sujan",
              jobTitle: "Senior Software Engineer",
              description: "Full Stack Developer & AI Enthusiast",
              url: "https://smsujan.netlify.app",
              sameAs: [
                "https://github.com/sadif50",
                "https://x.com/sadif50",
                "https://www.linkedin.com/in/sadif50",
              ],
              knowsAbout: [
                "Full Stack Development",
                "React",
                "Next.js",
                "Node.js",
                "TypeScript",
                "AI Integration",
                "Web Development",
                "Shopify Development",
              ],
              workExperience: {
                "@type": "WorkExperience",
                jobTitle: "Senior Software Engineer",
                description:
                  "Building performant web applications and leading development teams",
              },
            }),
          }}
        />
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
