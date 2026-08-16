import type React from 'react'
import { type Metadata, type Viewport } from 'next'
import { ViewTransitions } from 'next-view-transitions'
import { GeistMono } from 'geist/font/mono'
import { Handjet, Martian_Mono, Anek_Bangla } from 'next/font/google'
import { getTranslations } from 'next-intl/server'
import { SiteStructuredData } from '@/components/structured-data'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Fastext } from '@/components/tt/fastext'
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

/*
 * Glyphs built out of cells, the way a teletext row is.
 *
 * The ELGR (element grid) and ELSH (element shape) axes are requested
 * explicitly: without them next/font serves static instances and the
 * lettering renders as thin pixels rather than as square cells with a visible
 * gap between them, which is the whole character of the face.
 */
const display = Handjet({
  subsets: ['latin'],
  axes: ['ELGR', 'ELSH'],
  variable: '--font-display',
  display: 'swap',
  // Handjet has no metric overrides in next/font's table; it is display-only
  // here, so a metric-matched fallback would buy nothing.
  adjustFontFallback: false
})

/* The UI, data and label voice. */
const monoUi = Martian_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono-ui',
  display: 'swap'
})

/* Bengali sets proportionally inside the lattice rather than fighting it. */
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
IMPECCABLE DIRECTION CONTRACT

THESIS: A portfolio transmitted as a broadcast teletext service — every route
a three-digit page, keyable. It refuses the centred-avatar, project-card,
neon-on-black developer portfolio.

OWN-WORLD: Pure black ground. The broadcast eight used semantically and only
semantically — yellow headline and primary action, cyan data and metadata,
white body, red alert and REVEAL, green status, magenta feature, blue as a
navigation field only (2.4:1 as text). Handjet cell-built display, Martian
Mono for UI and data, hairline-bounded panels, authored block-mosaic
graphics, static scanlines, zero border radius anywhere. Light theme is the
same service as a studio page-proof.

STORY: A recruiter mid-skim learns what he ships, where it shipped, and that
it is real, then takes the CV from the yellow FASTEXT key.

FIRST VIEWPORT: Masthead with the name in three-colour treatment and page 100
at the right; blue nav field; double-height yellow headline left with a cyan
mosaic storefront right; the primary CV key beneath it; a LATEST index of
numbered pages at the right rail; five verified figures set as broadcast
scores.

FORM: Teletext Service. User-pinned on the decision page over the roll's
assigned grounded direction (index 3, Proof of Purchase); seed key 1e0ffff8.

FINISH: unreviewed and undocumented is unfinished; this build ends with the
finish review, the verdict, and DESIGN.md
`

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f6f2' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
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
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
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
      'msapplication-TileColor': '#000000'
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
        monoUi.variable,
        bangla.variable,
        GeistMono.variable
      )}
      style={{ ['--font-prose' as string]: 'var(--font-geist-mono)' }}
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
                  className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60] focus:bg-tt-field-yellow focus:px-3 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.12em] focus:text-tt-on-field"
                >
                  {t('teletext.skip-to-content')}
                </a>

                <div className="flex min-h-screen flex-col pb-11">
                  <Header />
                  <main id="main" className="tt-shell w-full flex-1 py-5 sm:py-7">
                    {children}
                  </main>
                  <Footer />
                </div>

                <Fastext />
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
