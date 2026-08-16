---
name: SM Sujan Teletext Service
description: A portfolio transmitted as a broadcast teletext service — every route a three-digit page, keyable.
colors:
  ground: "hsl(0 0% 0%)"
  ground-proof: "hsl(40 20% 97%)"
  panel-proof: "hsl(0 0% 100%)"
  body: "hsl(0 0% 100%)"
  body-proof: "hsl(0 0% 4%)"
  headline: "hsl(60 100% 50%)"
  headline-proof: "hsl(46 100% 25%)"
  data: "hsl(180 100% 50%)"
  data-proof: "hsl(190 100% 26%)"
  status: "hsl(120 100% 50%)"
  status-proof: "hsl(125 78% 27%)"
  feature: "hsl(300 100% 50%)"
  feature-proof: "hsl(302 100% 32%)"
  alert: "hsl(0 100% 50%)"
  alert-proof: "hsl(0 100% 38%)"
  dim: "hsl(0 0% 62%)"
  dim-proof: "hsl(0 0% 34%)"
  field-yellow: "hsl(60 100% 50%)"
  field-yellow-proof: "hsl(52 100% 50%)"
  field-cyan: "hsl(180 100% 50%)"
  field-cyan-proof: "hsl(187 100% 62%)"
  field-red: "hsl(0 100% 50%)"
  field-red-proof: "hsl(0 100% 44%)"
  field-green: "hsl(120 100% 50%)"
  field-green-proof: "hsl(125 72% 38%)"
  field-magenta: "hsl(300 100% 50%)"
  field-magenta-proof: "hsl(302 100% 40%)"
  on-field: "hsl(0 0% 0%)"
  on-field-proof: "hsl(0 0% 4%)"
  on-field-invert: "hsl(0 0% 100%)"
  nav-field: "hsl(240 100% 34%)"
  nav-field-proof: "hsl(236 88% 32%)"
  nav-fg: "hsl(0 0% 100%)"
  rule: "hsl(180 100% 50% / 0.42)"
  rule-strong: "hsl(180 100% 50% / 0.85)"
  rule-proof: "hsl(0 0% 0% / 0.32)"
  rule-strong-proof: "hsl(0 0% 0% / 0.62)"
typography:
  display:
    fontFamily: "Handjet, ui-monospace, monospace"
    fontSize: "clamp(2.5rem, 8.5vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "0.045em"
    fontVariation: "\"ELSH\" 0, \"ELGR\" 2"
  headline:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "0.04em"
  title:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0.06em"
  body:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.7
  prose:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.12em"
  bangla:
    fontFamily: "Anek Bangla, Martian Mono, monospace"
    fontWeight: 400
    letterSpacing: "0"
rounded:
  none: "0px"
spacing:
  cell: "0.5rem"
  gutter: "1rem"
  region: "1.25rem"
  shell-inline: "clamp(0.75rem, 3vw, 2rem)"
components:
  key:
    backgroundColor: "transparent"
    textColor: "{colors.headline}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.25rem 0.625rem"
  key-active:
    backgroundColor: "{colors.headline}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
  fastext-key:
    backgroundColor: "{colors.field-yellow}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.none}"
    height: "2.75rem"
    padding: "0 0.25rem"
  panel:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.body}"
    rounded: "{rounded.none}"
    padding: "0.75rem"
  panel-bar:
    backgroundColor: "{colors.field-cyan}"
    textColor: "{colors.on-field}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "0.3125rem 0.625rem"
    height: "2rem"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.body}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.625rem"
  input-focus:
    backgroundColor: "transparent"
    textColor: "{colors.body}"
  input-invalid:
    textColor: "{colors.alert}"
  nav-item:
    backgroundColor: "{colors.nav-field}"
    textColor: "{colors.nav-fg}"
    rounded: "{rounded.none}"
    padding: "0.25rem 0.5rem"
  nav-item-active:
    backgroundColor: "{colors.field-yellow}"
    textColor: "{colors.on-field}"
  cta-yellow:
    backgroundColor: "{colors.field-yellow}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.none}"
    padding: "0.625rem 1rem"
---

# Design System: SM Sujan Teletext Service

## Overview

**Creative North Star: "The Broadcast Service"**

This is a portfolio transmitted rather than published. Every route carries a three-digit page address, every address is keyable from the header, and the whole surface behaves the way a receiver behaves: a masthead announcing the page, a field of coloured keys, ruled regions of addressed rows, and a FASTEXT bar pinned to the foot of the transmission. The addressing is not costume — `routeForPage()` resolves a typed code to a real route, and typing any digit anywhere on the page starts a code.

Colour here is semantic and only semantic. The broadcast eight each carry exactly one job, and that job is identical in both themes: yellow is the headline and the primary action, cyan is live data and metadata, white is body, red is alert and REVEAL, green is status, magenta is feature, blue is the navigation field, black is ground. Nothing is ever tinted for decoration; a colour appearing anywhere is a claim about what that element is.

The two themes are two renditions of one world, not a palette and its inversion. Dark is the broadcast scene: pure saturated values on pure black. Light is the studio page-proof: the same roles printed on paper, with text-bearing hues darkened to their AA-passing print equivalents while any hue used as a *field* keeps its pure value and takes black type. Density is high and deliberate — hairline rules bound every region, block-mosaic graphics are assembled from character cells, and there is not one rounded corner in the build.

**Key Characteristics:**
- Every route is a numbered page (100/200/300/400/500/404), keyable from the header
- Semantic-only colour: eight hues, eight jobs, identical across themes
- Zero border radius, enforced globally with `border-radius: 0 !important`
- Hairline-bounded regions with solid coloured field headers carrying black type
- Handjet cell-built display type, Martian Mono for all UI and data
- Authored block-mosaic bitmaps instead of an icon library
- Static scanline overlay and one authored motion moment

## Colors

Eight broadcast hues on a pure ground, each bound to one job and never spent on another.

### Primary
- **Broadcast Yellow** (dark `hsl(60 100% 50%)` / proof `hsl(46 100% 25%)` as type, `hsl(52 100% 50%)` as field): headlines, the primary action, the active navigation key, the CV. This is the loudest thing on any page and it points at exactly one destination.

### Secondary
- **Broadcast Cyan** (dark `hsl(180 100% 50%)` / proof `hsl(190 100% 26%)`): live data, figures, dates, metadata, page numbers in index rows, and every prose link. It is also the rule colour in the broadcast theme, which is why regions read as bounded rather than boxed.

### Tertiary
- **Broadcast Red** (dark `hsl(0 100% 50%)` / proof `hsl(0 100% 38%)`): alerts, form errors, required state, the REVEAL control, and the 404's signal mark. Nothing else.
- **Broadcast Green** (dark `hsl(120 100% 50%)` / proof `hsl(125 78% 27%)`): status only — available, on air, shipped, HOLD, employer badges. Also the prose code colour.
- **Broadcast Magenta** (dark `hsl(300 100% 50%)` / proof `hsl(302 100% 32%)`): feature and editor's pick — the featured article bar, the reach panel, the 404's status bar, prose blockquotes.
- **Navigation Blue** (dark `hsl(240 100% 34%)` / proof `hsl(236 88% 32%)`): the navigation strip's ground, and nothing else. It measures 2.4:1 as type on black, so it is a field or it is absent.

### Neutral
- **Broadcast Ground** (dark `hsl(0 0% 0%)` / proof `hsl(40 20% 97%)`): the page ground. Panels sit on the same value in dark; in the proof theme panels lift to true white.
- **Signal White** (dark `hsl(0 0% 100%)` / proof `hsl(0 0% 4%)`): body copy and list text.
- **Dim** (dark `hsl(0 0% 62%)` / proof `hsl(0 0% 34%)`): captions, notes, sources, timezone, copyright — the metadata that must recede.
- **Rule** (dark cyan at 42% / proof black at 32%; strong variants at 85% / 62%): the 1px boundary of every region. `rule-strong` bounds the masthead, the nav, the footer and the FASTEXT bar; plain `rule` bounds everything inside a page.

### Named Rules

**The One Job Rule.** Each of the eight hues carries exactly one meaning and that meaning does not change between themes, pages, or components. A green border means status. A red border means alert. If an element needs a colour and has no role, it is white, dim, or a rule.

**The Inversion Rule.** A control filled with a *text-role* colour flips its label to `--tt-ground`; a control filled with a *field* colour flips its label to `--tt-on-field`. Getting this backwards is what breaks the proof theme — black on dark teal fails, and ground-coloured type on a pure yellow field fails. Check which family the fill came from before you pick the label colour.

**The Field-Only Blue Rule.** Blue is never type. It is the navigation strip's ground and nothing else. Text on blue is `--tt-nav-fg` (white) or the inverted yellow field.

**The Yellow Headline Rule.** `.tt-page-title` is yellow-on-black in the broadcast theme and black-on-a-solid-yellow-field in the proof theme. Pure yellow reads at 19:1 on the broadcast ground and under 2:1 on paper, and darkening it far enough to pass turns it olive — so the proof theme uses the board's other yellow treatment instead. Same role, same reading, both themes.

## Typography

**Display Font:** Handjet (variable, `ELGR`/`ELSH` axes requested explicitly)
**UI / Data / Label Font:** Martian Mono (400/500/700)
**Long-form Prose Font:** Geist Mono (bound to `--font-prose`)
**Bengali Font:** Anek Bangla (400/600/700)

**Character:** Handjet's glyphs are built out of cells the way a teletext row is, and the axes carry the whole effect — `ELGR 2` fills each cell, `ELSH 0` keeps the cell square, and the positive `0.045em` tracking holds the gap between cells open so the lettering reads as assembled across a room. Martian Mono does everything else: it is wide, mechanical, and tabular, so figures line up in columns without any help. Geist Mono is the one place the lattice relaxes, for reading rather than scanning.

### Hierarchy
- **Display** (Handjet 700, `clamp(2.5rem, 8.5vw, 5.25rem)` on the front page, `clamp(2.5rem, 7.5vw, 4.5rem)` on section pages, `clamp(2rem, 6vw, 3.25rem)` on articles, line-height 0.92, uppercase, `text-wrap: balance`): page headlines, the wordmark, the page counter, panel addresses, and the figures' numerals. Always paired with `.tt-page-title` when it is the page's own h1.
- **Headline** (Martian Mono 700, 0.875rem, tracking 0.04em, uppercase): job titles, article titles inside cards, the CV block's heading.
- **Title / Field Bar** (Martian Mono 700, 0.75rem rising to 0.8125rem at 640px, tracking 0.06em, uppercase, min-height 2rem): the `.tt-bar` region header. Narrow screens keep the smaller step so the taller bar never buys height by truncating more of the title.
- **Body / Data Row** (Martian Mono 400, 0.8125rem, line-height 1.7, tabular numerals): `.tt-row` — the index rows, the career bullets, dates, and every list that has to hold column discipline.
- **Prose** (Geist Mono 400, 0.9375rem, line-height 1.75, max-width 68ch): article bodies and the profile long read. Headings inside prose revert to Martian Mono uppercase.
- **Label / Cell** (Martian Mono 700, 0.6875rem, line-height 1.6, tracking 0.06–0.14em, uppercase): the `text-cell` step — every rule label, caption, badge, tag chip, status line and form label.

### Named Rules

**The Display-Is-Address Rule.** The cell-built face is reserved for page addresses, page headlines, the wordmark, and the figures' numerals. It never sets a sentence, a label, or a body of copy.

**The Latin Wordmark Rule.** `.tt-display-latin` keeps Handjet in every locale, including Bengali. The wordmark and page numbers are the service's identity, not translated copy.

**The Bengali Lattice Rule.** Under `:lang(bn)` the cell lattice still governs row height, rules, fields and block graphics, but Bengali text sets proportionally inside its row: letter-spacing is forced to `0 !important` because the tracking that gives Latin labels their broadcast character pulls Bengali conjuncts apart, and `.tt-display-glow` is disabled because Anek Bangla's heavier strokes bloom into a smear at the same glow alpha.

## Layout

The shell is a single measure — `max-width: 92rem`, centred, with `clamp(0.75rem, 3vw, 2rem)` of inline padding — applied identically to the masthead, the navigation strip, the main region and the footer, so every band on the page shares one left and right edge.

Vertical rhythm is one scale for the whole service: `Section` stacks a page's regions at `gap-4` rising to `gap-5` at 640px, and main is padded `py-5`/`py-7`. The body reserves `pb-11` for the fixed FASTEXT bar so no content ever sits under it.

Page composition is a 12-column grid at the `lg` breakpoint and a single column below it. The front page runs 7/5 — argument, keys, status and proof on the left, picture region and the LATEST index on the right — then 8/4 for the long read against the stack, reach and rating rail. Project cards run 5/7 inside their own body, picture against copy. Figures are a `grid-cols-2 → sm:3 → lg:5` strip of ruled cells, or a `layout="rows"` variant where each figure is a ruled row with the numeral flush right, used when the strip has to hold a column instead of a full page width.

The header is sticky at the top with the masthead row, the blue navigation field beneath it, and — below 640px only — a third strip carrying the language and theme controls, which the masthead has no room for on phones. Navigation keys hide their label below `sm` and show only the page number, except the active key which always shows both.

**The One Measure Rule.** Every band uses `.tt-shell`. A region that needs to bleed still aligns its content to that measure.

## Elevation & Depth

There are no shadows in this system and there is no elevation. Depth is carried entirely by hairline rules and solid colour fields: a region is a 1px bounded rectangle, its header is a solid hue, and a control that is pressed or focused inverts to a filled block. Nothing floats, nothing lifts, nothing blurs.

The one non-flat surface treatment is atmospheric rather than structural: a fixed full-viewport `repeating-linear-gradient` scanline overlay at `z-index: 60`, 1px on / 2px off, drawn in white at 5% in the broadcast theme and in black at 2.8% in the proof theme. It is `pointer-events: none` and it sits above everything including the FASTEXT bar.

The display face carries an optional glow — `.tt-display-glow` paints two text-shadows at `--tt-glow-alpha` 0.34 in the broadcast theme only; the proof theme sets that alpha to 0, so the same class is inert on paper.

**The No-Shadow Rule.** Shadows do not exist here. If something needs to separate from its neighbour, give it a rule or a field. `box-shadow` appears nowhere in this system except the display glow, which is a `text-shadow` and a broadcast artefact, not depth.

## Shapes

Every corner in this build is square, enforced globally: `* { border-radius: 0 !important; }` in base, `--radius: 0px`, and Tailwind's `borderRadius` scale collapsed to `0px` at `sm`, `md` and `lg`. There is no exception anywhere, including third-party UI primitives.

The recurring form is the bounded cell. A 1px hairline (`--tt-rule-w`) is the only border weight in the system, in one of two strengths. Regions are rectangles; keys are rectangles that fill on state; chips and badges are small rectangles that never fill; figures are ruled cells in a grid; index rows are separated by `divide-y` hairlines rather than bounded individually.

Graphics are authored bitmaps. `Bitmap = readonly string[]` where `#` is a lit cell and `.` is ground, rendered to SVG as merged horizontal runs with `shapeRendering="crispEdges"` and a `0.14` cell gap so the grid stays visible. The set is drawn at 16×16 with one 32×22 picture-scale storefront for hero use. Cells are square; a mosaic scales by its viewBox, never by a raster.

**The Square-Cell Rule.** No radius, no ellipse, no rounded avatar, no pill. If a shape cannot be assembled out of square cells, it does not belong on this service.

## Components

### Keys (the button primitive)

Every control in this world is a key: a bounded cell that inverts to a solid field when pressed, hovered or focused.

- **Shape:** hard rectangle, 1px border in `currentColor`, no radius.
- **Default:** transparent fill, border and label both the tone colour. Tones map to *text-role* tokens — yellow→headline, cyan→data, white→body, red→alert, green→status, magenta→feature — because the border and label share one colour and must clear contrast as type in both themes.
- **Hover / focus / active:** `background: currentColor` and the label flips to `--tt-ground`. The transition is `120ms steps(2, end)` on background and colour — stepped, not eased, because this world switches rather than fades.
- **Typography:** Martian Mono 700, 0.75rem, tracking 0.08em, uppercase, `white-space: nowrap`. The hero's primary keys scale up to `text-sm` with `px-4 py-2.5`.
- **Chevron:** an optional `>` glyph pushed to the end with `ms-auto`, aria-hidden.
- **Disabled:** `opacity-45` with pointer events off.

### FASTEXT bar (signature component)

Four coloured keys fixed to the foot of every route, in broadcast order: red CONTACT, green PROJECTS, yellow CV, cyan INDEX. All four are *fields* carrying `--tt-on-field` labels, 2.75rem tall, `grid-cols-4`, bounded above by a strong rule and backed by the ground colour. Hover is `brightness-110` on filter alone. The CV lives on the yellow key — that placement is the mechanism by which the CV stays one interaction from any route on any breakpoint.

### Panel (cards / containers)

- **Corner style:** square, always.
- **Border:** 1px `--tt-rule`.
- **Background:** `--tt-panel` (black in broadcast, white in proof).
- **Header:** a solid `.tt-bar` field whose hue states the region's role — yellow for a headline region, cyan for data, magenta for a feature, green for status. The page address rides at the right of the bar in the display face, inheriting the bar's own foreground rather than the display token.
- **Bar label inversion:** yellow and cyan bars take `--tt-on-field`; magenta and green bars take `--tt-on-field-invert` (white), because those two fields are dark enough in the proof theme that black type fails.
- **Internal padding:** `p-3` rising to `p-4` at 640px.
- **Shadow strategy:** none. See Elevation & Depth.

### Index list (signature component)

The numbered index — a ruled list of addresses, not a grid of cards. Each row is `divide-y` separated, `tt-row` typed, and built as: bold tabular page number (toned data/headline/feature/status by what kind of thing it addresses), title, and an optional right-aligned dim note carrying a date, a rating or a read time. Hover inverts the title alone to a filled block (`group-hover:bg-tt-body group-hover:text-tt-ground`), which is how every text link in this system behaves.

### Figures (signature component)

Verified numbers set the way a service sets live scores: an enormous cyan display numeral (`clamp(2rem, 5vw, 3.25rem)` in strip layout) over a small white uppercase label, with a dim source note underneath. Ruled cells in a grid, or one figure per ruled row with the numeral flush right.

### Inputs / fields

- **Style:** transparent fill, 1px `--tt-rule-strong` border, `px-2.5 py-2`, 0.8125rem, no radius. Labels are the `text-cell` step in cyan above the field.
- **Focus:** border shifts to `--tt-field-yellow`, native outline suppressed. Everywhere else in the build, focus is the global ring: `2px solid` field yellow at `2px` offset.
- **Error:** border and message both switch to red, message is a 0.6875rem bold uppercase line wired by `aria-describedby`.
- **Submit:** a solid yellow field with `--tt-on-field` type that hollows out on hover (`bg-transparent`, label to `--tt-headline`); while submitting it drops to a 40% yellow fill and the label carries the `.tt-cursor` blink.

### Page jump (signature component)

A 4.5ch numeric input in the navigation field: white type at 45% white border on blue, placeholder `___`, tracking 0.2em, tabular. Focus turns the border and the value yellow; an unroutable code turns both red and announces through a polite live region before clearing after 1.1s. Any digit pressed outside a text field focuses it and starts the code; three digits routes; Escape clears.

### Navigation

The masthead sets the wordmark in three colours — `S` in headline yellow, `M` in data cyan, `SUJAN` in body white — beside the current page number in the display face. Below it, the navigation strip is a solid blue field: keys are white uppercase 0.6875rem at tracking 0.1em, showing page number always and label from `sm` up; hover inverts to a white field with blue type; the active key is a yellow field with `--tt-on-field` type and carries `aria-current="page"`.

### Reveal (signature component)

The concealed-content control. The content is always live in the markup — the mailto is a real link for keyboard and screen-reader users — and REVEAL only controls whether the decoder draws it: concealed state paints a cyan field with `text-transparent` over it. The button is red-bordered, filling to a red field with `--tt-on-field` type when revealed.

### Pagination

Subpage stepping, framed as a held carousel: a bounded strip carrying the SUBPAGES label in cyan, an `NN/NN` tabular counter, a green-bordered HOLD badge, and two `<<`/`>>` keys that invert to white fields on hover and drop to dim at 45% opacity when exhausted. The carousel never advances on its own.

### Prose

The one region where the lattice relaxes: Geist Mono at 68ch, `1.15em` between blocks. Headings revert to Martian Mono uppercase in headline yellow (h3 in cyan). Links are cyan underlined at 3px offset and invert to a filled cyan block on hover. Unordered list markers are a cyan `■`; ordered lists use a cyan tabular counter. Code is green on a 12% green wash; `pre` adds a hairline and a 7% green ground. Blockquotes take a 1px magenta left rule and magenta type.

## Do's and Don'ts

### Do:
- **Do** give every new route a three-digit address in `PAGES`, extend `routeForPage()` to resolve it, and number its items with `subpage()` so the page-jump and the index rows keep working.
- **Do** pick a colour by its job. Yellow means headline or primary action; cyan means data; green means status; red means alert; magenta means feature. A colour with no role is not applied.
- **Do** apply the Inversion Rule when filling a control: text-role fill → `--tt-ground` label; field fill → `--tt-on-field` label (or `--tt-on-field-invert` on magenta and green).
- **Do** bound every region with a 1px `--tt-rule` hairline and title it with a `.tt-bar` field carrying its page address.
- **Do** use `.tt-display` only for addresses, page headlines, the wordmark and figure numerals, and always pair a page's own h1 with `.tt-page-title`.
- **Do** draw new graphics as `Bitmap` arrays and render them through `Mosaic`.
- **Do** set data in `.tt-row` with tabular numerals so columns align across rows.
- **Do** keep long-form reading in `.prose` at its 68ch measure.

### Don't:
- **Don't** introduce a border radius. The global `border-radius: 0 !important` is the invariant, not a default.
- **Don't** add a box-shadow, a gradient fill, a blur, or a glassy surface. Separation is a rule or a field.
- **Don't** set blue as type anywhere. It is the navigation field's ground only.
- **Don't** put pure yellow type on the proof theme's paper, and don't darken it into olive to try — use the yellow field treatment.
- **Don't** add colours outside the broadcast eight, including vendor brand hex. Brand SVGs were pulled from the project chips for exactly this reason: they put a second palette on a page whose colours each mean one thing.
- **Don't** reach for an icon library. Content chrome draws its marks as authored mosaics.
- **Don't** ease a state change with a long fade. Controls switch in `120ms steps(2, end)`; the one authored motion moment is the page-number tune-in (`260ms`, seven 55ms frames) and the cursor blink, both reduced-motion safe.
- **Don't** put content in a hover-only affordance. The project screenshots were moved out of a tooltip precisely because a recruiter on a phone never saw them.
- **Don't** let a subpage carousel advance on its own; the reader steps it, and the HOLD badge says so.
