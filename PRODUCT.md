# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: recruiters and hiring managers** screening S M Sujan for a full-time
remote software engineering role. They arrive from LinkedIn, a job application,
or a search for his name. They skim — often on a phone, often with a dozen other
candidates open in adjacent tabs — and they are looking for a fast answer to
"is this person real, senior enough, and worth a call?"

**Secondary: agency and startup clients** evaluating him for contract SaaS or
Shopify app work. Same skim behavior, but they weigh shipped commercial
products and business outcomes more heavily than employment history.

**Tertiary: fellow engineers** arriving from GitHub, X, or a blog post link.
They read rather than skim.

## Product Purpose

A personal portfolio site that converts a name-search or a LinkedIn click into a
concrete hiring action. Success is a recruiter opening the CV, and — further
down the funnel — sending a message through the contact form. The site is not a
gallery for its own sake; every surface exists to make the case that its subject
ships production software.

## Positioning

Most developer portfolios list technologies. This one can point at software that
strangers pay for: **Better COD Form & Upsells** and **SpeedCart**, two
multi-tenant SaaS products live on the Shopify App Store — the second at a 5★
merchant rating — plus a returns-management system and a lead-capture platform.

The positioning is *software engineer who delivers multi-tenant SaaS end to
end*, with the Shopify ecosystem as the place that happened rather than as the
ceiling: subscription billing, tenant onboarding, webhook reliability under
idempotency guarantees, and customer-facing analytics are the transferable
claims. Breadth of framework familiarity is not the differentiator. A
neighboring portfolio cannot truthfully copy "my app is on the App Store with
5 stars from real merchants."

## Operating Context

- Visitors are mid-skim, often mobile, often comparing candidates side by side.
- The CV lives on Google Drive (external link, opens in a new tab). It is the
  primary conversion target and must be reachable from every page.
- Contact submissions are delivered by Resend to the site owner's inbox.
- The site is bilingual: English and Bangla, switchable at any route.
- Both light and dark appearance are real usage scenes; neither is a fallback.

## Capabilities and Constraints

**Must be preserved:**

- Bangla (`bn`) locale alongside English, with the language switcher, driven by
  `next-intl` and `src/messages/{en,bn}.json`.
- Light/dark theming through `next-themes`, system-aware.
- All five routes at their current URLs — `/`, `/career`, `/projects`, `/blog`,
  `/blog/[slug]`, `/contact` — with their existing SEO metadata, keyword sets,
  sitemap, robots, and structured data intact.
- The working Resend-backed contact form (`src/app/api/send/route.ts`) and the
  blog post content in `src/data/index.ts`, unchanged as content.

**Technical:** Next.js 14 App Router, TypeScript, Tailwind CSS, shadcn/ui
primitives, `next-view-transitions`, Vercel Analytics and Speed Insights.
Deployed to Vercel (a Netlify config is also present).

**Terminology:** "Software Engineer", "full-stack JavaScript", "multi-tenant
SaaS", "SaaS product delivery", "tenant onboarding", "subscription billing",
"webhook reliability", "idempotency", "merchant".

## Brand Commitments

- Name displayed as **S M SUJAN**; initials **SM**; handle `sadif50` across
  GitHub, LinkedIn, and X.
- Existing avatar asset at `public/assets/avatar.webp`.
- Based in Dhaka, Bangladesh — stated openly, and paired with remote
  availability across time zones.
- Voice: plain, factual, first-person, no hype. Claims are specific and
  verifiable.

## Evidence on Hand

- **Real, verifiable (source: the owner's two current CVs, Sept 2026):**
  SpeedCart on the Shopify App Store (5★); **Better COD Form & Upsells** on the
  Shopify App Store at <https://apps.shopify.com/better-cod>, serving merchant
  storefronts in 9 languages; employment history at Normalize, OctiDev,
  DevSpike, and Freelance IT Lab with dates and responsibilities; 5+ years of
  professional software development, of which 3+ are commercial SaaS; 20+
  technical interviews conducted; 4 interns/juniors mentored; 100+ client sites
  delivered at Freelance IT Lab; 2 full products shipped end to end at
  Normalize; HSC (Science), Agricultural University College, Mymensingh.
- **Assets:** project screenshots in `public/projects/images/`, project demo
  videos in `public/projects/videos/`, avatar, OG image.
- **Six blog posts** with real bodies in `src/data/index.ts`.
- **Absent — must not be fabricated:** client testimonials, named customer
  logos, revenue or GMV figures, download or install counts, star counts beyond
  the SpeedCart 5★ rating, salary or rate figures, certifications, degrees.

## Product Principles

1. **Proof over adjectives.** Every claim on the site is anchored to a shipped
   artifact, a date, or a number that exists. Nothing is invented to fill a
   layout.
2. **The skim is the design target.** A recruiter who reads only the first
   viewport must leave knowing what he builds, where it shipped, and how to get
   the CV.
3. **The CV is always one click away.** From any route, on any breakpoint.
4. **Bilingual is structural, not bolted on.** Layouts must survive Bangla's
   longer strings and different typographic color without breaking.
5. **Both themes are first-class.** Neither light nor dark is a degraded mode.
6. **The section index is stable.** A section carries the same two-digit number
   in the nav, in its own heading, and in the footer. That spine is the site's
   navigational idea; numbering a section differently in two places breaks it.

## Accessibility & Inclusion

No formal standard was specified by the owner. Baseline expectations apply:
keyboard-reachable navigation and controls, visible focus states, text contrast
meeting WCAG AA in both themes, honored `prefers-reduced-motion`, correct
heading order, and real labels on the contact form's inputs.
