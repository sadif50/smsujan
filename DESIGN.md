---
name: Signal
description: A hiring case set on a near-black canvas with one lime signal colour and a numbered five-section spine.
colors:
  canvas: "hsl(100 9% 4%)"
  canvas-light: "hsl(80 20% 97%)"
  surface: "hsl(100 7% 7%)"
  surface-light: "hsl(0 0% 100%)"
  surface-2: "hsl(100 6% 10%)"
  surface-2-light: "hsl(80 14% 95%)"
  ink: "hsl(80 12% 94%)"
  ink-light: "hsl(90 10% 8%)"
  muted: "hsl(90 6% 62%)"
  muted-light: "hsl(95 6% 38%)"
  signal: "hsl(74 87% 63%)"
  signal-light: "hsl(78 100% 24%)"
  signal-field: "hsl(74 87% 63%)"
  on-signal: "hsl(100 12% 5%)"
  on-signal-light: "hsl(90 12% 7%)"
  line: "hsl(80 20% 92% / 0.10)"
  line-strong: "hsl(80 20% 92% / 0.20)"
  line-light: "hsl(90 8% 12% / 0.14)"
  line-strong-light: "hsl(90 8% 12% / 0.26)"
  destructive: "hsl(4 90% 64%)"
  destructive-light: "hsl(4 74% 42%)"
typography:
  display:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui"
    fontSize: "clamp(2.75rem, 8vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  sectionTitle:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui"
    fontSize: "clamp(2rem, 5vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  cardTitle:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui"
    fontSize: "0.9375rem"
    lineHeight: 1.7
  standfirst:
    fontFamily: "Inter, ui-sans-serif, system-ui"
    fontSize: "1.125rem"
    lineHeight: 1.6
  eyebrow:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.18em"
    textTransform: "uppercase"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontVariantNumeric: "tabular-nums"
  bangla:
    fontFamily: "Anek Bangla, Inter, sans-serif"
    letterSpacing: "0"
radius:
  panel: "0.875rem"
  field: "calc(0.875rem - 4px)"
  pill: "999px"
spacing:
  shell: "max-width 78rem, padding-inline clamp(1rem, 4vw, 2.5rem)"
  pageRhythm: "4rem mobile / 5rem from sm — the gap between a page's regions"
  regionRhythm: "2.5rem — heading to content inside a region"
  panelPadding: "1.5rem mobile / 2rem from sm"
motion:
  entrance: "sg-rise — 12px up, 620ms cubic-bezier(0.22, 1, 0.36, 1)"
  hover: "220ms cubic-bezier(0.22, 1, 0.36, 1) on border, background, transform"
  marquee: "38s linear infinite, paused on hover, off under reduced motion"
  pulse: "2.4s ease-in-out — availability and live dots only"
---

# Signal

## Overview

A portfolio whose only job is to convert a name-search or a LinkedIn click into
a CV open and, further down, a message. It refuses the two usual failure modes:
the gallery that shows work without saying who shipped it, and the wall of
framework logos that says nothing at all.

The direction takes its cues from the dark, neon-accented developer-portfolio
family — near-black ground, one high-energy accent, generous whitespace, hard
typographic hierarchy — and commits to a single organising idea of its own: a
**numbered five-section spine**. Every section of the site carries the same
two-digit index in the header, in its own heading, and in the footer, so a
recruiter mid-skim always knows which of five places they are in and how much
is left.

The accent is not decoration. Lime appears on exactly three kinds of thing:
something to act on (the CV pill, the primary action), something that is live
(the availability dot, the current role, the App Store rating), and the index
that marks position. Nothing else in the palette is coloured at all.

## Colors

Two greys and one signal. `ink` carries everything that is read as a sentence,
`muted` everything that is only scanned, `signal` only the three cases above.

Dark is the primary rendition: a 4%-lightness canvas with a faint green cast so
the lime does not read as a foreign object dropped onto neutral black.

Light is the same page printed, and it needs one asymmetry. Lime at 63%
lightness is 1.4:1 on white — unusable as type — so in light mode `signal`
darkens to an olive-lime that clears 4.5:1, while `signal-field` keeps the pure
hue wherever the lime is a *background* carrying near-black type. The headline
mark uses `signal-field` in both themes for the same reason: darkening the band
would turn the loudest word on the page olive.

Hairlines are the only structural device. `line` bounds panels and separates
rows; `line-strong` is for controls, where a border has to be found by eye.

## Typography

Three faces, each with one job.

**Space Grotesk** sets every display size — page titles, section titles, card
titles, figures. Its flat terminals and squared bowls give the big sizes an
engineered edge without tipping into novelty. Tracking is negative (-0.035em)
because the face opens up badly at 5rem.

**Inter** sets everything read as a sentence: standfirsts, body copy, career
bullets, article prose. Nothing else.

**JetBrains Mono** sets the index spine, eyebrows, dates, figures' notes, tags
and button labels — everything that is a coordinate rather than a sentence. It
is always uppercase with 0.12–0.18em tracking at 0.6875–0.75rem.

Bengali sets in **Anek Bangla** with tracking forced to zero: the wide tracking
that gives the Latin labels their character pulls Bengali conjuncts apart. The
wordmark keeps the Latin display face in every locale — it is the site's
identity, not translated copy.

## Layout

One measure: 78rem with a fluid inset. Every page is a stack of regions
separated by a single rhythm value, and every region opens with the same
heading block — index, label, a hairline running to the edge, then the title.

Content grids are 12-column from `lg`. The hero is 7/5; the profile is 7/5;
projects with a screenshot are 5/7 and alternate sides down the list; projects
without one split their body 7/5 so the panel never carries a half-empty right
side.

Career is deliberately not a card grid. Four employers are read by comparing
dates down a single column, and a grid scatters them; it runs as a timeline
with a dot rail, the current role's dot filled in signal.

## Elevation & Depth

There is no shadow anywhere. Depth is carried by three surfaces (`canvas`,
`surface`, `surface-2`) and hairlines. A fixed dot lattice sits behind the
whole page at 5–7% for grain, with one radial signal bloom anchored to the top
of the viewport — both are `position: fixed` and `-z-10`, so they never scroll
against the content.

## Shapes

Rounded, not soft: 0.875rem on panels, pills on every control and tag. The
corner tick on a hoverable panel — a 0.4rem signal dot that scales in at the
top-right — is the one flourish the system allows itself, and it is the same
gesture everywhere it appears.

## Components

- **Header** — a floating pill that is transparent over the hero and grows a
  border and a blur only after 12px of scroll. The CV is exposed at every
  breakpoint; the section list collapses into a sheet under `md`.
- **SectionHeading** — index, label, hairline, title, optional standfirst,
  optional trailing action. The index is optional so a sub-section (Education)
  can sit under a numbered page without claiming a number.
- **Stats** — four figures in a hairline-gapped grid. Each carries a note
  saying where the number comes from; an unattributed number on a portfolio is
  worth nothing.
- **Marquee** — the stack, as a slow edge-faded ticker. It pauses on hover,
  stops entirely under reduced motion, and duplicates its track for the loop
  with the second copy hidden from assistive technology.
- **ActionLink / ActionButton** — three weights: `signal` for the one thing a
  visitor should do on a page, `outline` for the alternative, `ghost` for
  navigation. The arrow nudges 2px on hover.
- **Chip** — one tag, one fact. Never a vendor colour, never a logo. `chip-wrap`
  is the variant for a chip carrying a sentence.
- **Panel / panel-link** — the bounded region, and its interactive form: lifts
  3px, takes the signal on its edge, shows the corner tick.

## Do's and Don'ts

**Do** keep the section index stable — the same number in the nav, the heading
and the footer. The spine is the whole navigational idea; a section numbered
differently in two places breaks it.

**Do** attribute every figure. "5.00" means nothing; "5.00 — SpeedCart, Shopify
App Store" is checkable.

**Do** spend the signal on action, liveness and position. Three cases, no more.

**Don't** add a second accent. Two accents means neither one marks anything.

**Don't** use a shadow to raise something. Three surfaces and a hairline.

**Don't** put a project's only screenshot behind a hover — a recruiter on a
phone has no hover, and work that is invisible on mobile is not a portfolio.

**Don't** let a claim onto the page that a stranger cannot check.
