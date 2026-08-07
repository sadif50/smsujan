import type React from 'react'
import { type Metadata, type Viewport } from 'next'
import { ViewTransitions } from 'next-view-transitions'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { getTranslations } from 'next-intl/server'
import { SiteStructuredData } from '@/components/structured-data'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ThemeProvider } from '@/components/theme-provider'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import { Toaster as ToasterProvider } from '@/components/ui/toaster'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { type Locale } from '@/i18n'
import { cn } from '@/lib/utils'
import {
  OG_IMAGE,
  OG_LOCALES,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  withLocale
} from '@/lib/seo'
import '../styles/globals.css'

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
  ]
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    title: {
      default: t("seo.home.title"),
      template: `%s | ${SITE_NAME}`,
    },
    description: t("seo.home.description"),
    metadataBase: new URL(SITE_URL),
    applicationName: `${SITE_NAME} - Portfolio`,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: {
      email: false,
      telephone: false,
    },
    category: "technology",
    manifest: "/site.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      siteName: `${SITE_NAME} - Portfolio`,
      url: absoluteUrl(withLocale("/", locale)),
      locale: OG_LOCALES[locale] ?? "en_US",
      alternateLocale: Object.entries(OG_LOCALES)
        .filter(([code]) => code !== locale)
        .map(([, ogLocale]) => ogLocale),
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@sadif50",
      creator: "@sadif50",
      images: [OG_IMAGE],
    },
    verification: {
      google: "6iL90yGWvfHlczFhkrW8H7rKSvuWsGDasWB_zY1WJr0",
    },
    other: {
      "msapplication-TileColor": "#000000",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={cn(
        "min-h-screen bg-background font-sans antialiased overflow-y-scroll",
        GeistSans.variable,
        GeistMono.variable
      )}
      suppressHydrationWarning
    >
      <body className="w-full">
        <SiteStructuredData />
        <NextIntlClientProvider messages={messages}>
          <ViewTransitions>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <TooltipProvider>
                <main className="flex flex-col items-center justify-center min-h-screen pt-24 pb-8 px-4">
                  <Header />
                  {children}
                  <Footer />
                </main>
              </TooltipProvider>
              <Toaster />
              <ToasterProvider />
            </ThemeProvider>
            <Analytics />
            <SpeedInsights />
          </ViewTransitions>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
