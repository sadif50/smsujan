import type React from 'react'
import { type Metadata, type Viewport } from 'next'
import { ViewTransitions } from 'next-view-transitions'
import { Space_Grotesk, Inter, JetBrains_Mono, Anek_Bangla } from 'next/font/google'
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

/* Space Grotesk — the headline voice. Its flat terminals and squared bowls
 * give the display sizes an engineered edge without tipping into novelty. */
const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-display',
  display: 'swap'
})

/* Inter — everything that is read as a sentence. */
const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap'
})

/* JetBrains Mono — section indices, labels, figures, metadata. */
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap'
})

/* Bengali sets in its own face at the same optical weight. */
const bangla = Anek_Bangla({
  subsets: ['bengali', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-bangla',
  display: 'swap'
})

/**
 * The direction contract for this build. It is emitted into the markup so it
 * survives the production build and can be audited against the render.
 */
const DIRECTION_CONTRACT = `
DIRECTION CONTRACT

THESIS: A hiring case, not a gallery. One near-black canvas, one lime signal
colour, and a numbered five-section spine that tells a skimming recruiter
where they are at all times.

OWN-WORLD: Canvas 4% lightness with a green cast; a single signal hue used
only for what a visitor should act on, read as live, or navigate by. Two
greys carry everything else. Space Grotesk display, Inter prose, JetBrains
Mono for indices and metadata. Hairline-bounded rounded panels that lift and
take the signal on their edge, a dot lattice for grain, and one slow stack
ticker. Light theme is the same page printed: the signal keeps its hue as a
field and darkens to an AA-passing olive-lime as type.

STORY: A recruiter mid-skim learns what he ships, that it shipped
commercially, and where the CV is, inside the first viewport.

FIRST VIEWPORT: Floating pill header with the CV always exposed; availability
row; a display headline with the operative phrase marked in signal; the CV
and work actions; four verified figures set as a bordered proof strip; a
portrait panel carrying the App Store rating.

FINISH: content is sourced from the current CV; every claim on the page is
one a stranger can check.
`

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f9f4' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0b09' }
  ]
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })

  return {
    title: {
      default: t('seo.home.title'),
      template: `%s | ${SITE_NAME}`
    },
    description: t('seo.home.description'),
    metadataBase: new URL(SITE_URL),
    applicationName: `${SITE_NAME} - Portfolio`,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: {
      email: false,
      telephone: false
    },
    category: 'technology',
    manifest: '/site.webmanifest',
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
        { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
        { url: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' }
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1
      }
    },
    openGraph: {
      type: 'website',
      siteName: `${SITE_NAME} - Portfolio`,
      url: absoluteUrl(withLocale('/', locale)),
      locale: OG_LOCALES[locale] ?? 'en_US',
      alternateLocale: Object.entries(OG_LOCALES)
        .filter(([code]) => code !== locale)
        .map(([, ogLocale]) => ogLocale),
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
          type: 'image/png'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      site: '@sadif50',
      creator: '@sadif50',
      images: [OG_IMAGE]
    },
    verification: {
      google: '6iL90yGWvfHlczFhkrW8H7rKSvuWsGDasWB_zY1WJr0'
    },
    other: {
      'msapplication-TileColor': '#ccf34f'
    }
  }
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const messages = await getMessages()
  const t = await getTranslations({ locale })

  return (
    <html
      lang={locale}
      className={cn(
        'min-h-screen bg-background font-sans antialiased overflow-y-scroll',
        display.variable,
        body.variable,
        mono.variable,
        bangla.variable
      )}
      suppressHydrationWarning
    >
      <body className="w-full">
        <div
          hidden
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: `<!--${DIRECTION_CONTRACT}-->` }}
        />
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
                <a
                  href="#main"
                  className="btn btn-signal sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]"
                >
                  {t('a11y.skip-to-content')}
                </a>

                {/* The canvas texture. Fixed, non-scrolling, and behind
                    everything: a dot lattice for grain plus a single signal
                    bloom anchored to the top of the page. */}
                <div
                  aria-hidden="true"
                  className="dot-field pointer-events-none fixed inset-0 -z-10"
                />
                <div
                  aria-hidden="true"
                  className="signal-glow pointer-events-none fixed inset-x-0 top-0 -z-10 h-[70vh]"
                />

                <div className="relative flex min-h-screen flex-col">
                  <Header />
                  <main id="main" className="shell w-full flex-1 pb-14 pt-8 sm:pb-20 sm:pt-12">
                    {children}
                  </main>
                  <Footer />
                </div>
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
  )
}
