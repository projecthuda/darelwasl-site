---
name: Dar El Wasl
description: Business setup in Saudi Arabia, drawn as a transit network and framed by Riyadh at night.
colors:
  ink: "#1f2147"
  ink-2: "#44476d"
  ink-3: "#62658a"
  night: "#10122b"
  on-night: "#ffffff"
  on-night-2: "#c3c6e2"
  rule: "#e3e4ee"
  rule-2: "#cfd2e0"
  paper: "#ffffff"
  paper-2: "#f2f3f8"
  muted-line: "#d8dae6"
  line-blue: "#0b6bcb"
  line-orange: "#d45f0c"
  line-green: "#00875a"
  line-purple: "#7b3fa0"
  whatsapp: "#128c7e"
typography:
  display:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.375rem, 1.3rem + 4vw, 4.25rem)"
    fontWeight: 650
    lineHeight: 1.04
    letterSpacing: "-0.032em"
  hero:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.5rem, 1.35rem + 3.6vw, 4.125rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem)"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.5vw, 1.3125rem)"
    fontWeight: 380
    lineHeight: 1.55
  body:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 380
    lineHeight: 1.6
  label:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.2
  group-label:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
  small:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 380
    lineHeight: 1.5
rounded:
  sm: "8px"
  md: "10px"
  lg: "16px"
  pill: "999px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  s-10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "13px 20px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "13px 20px"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "13px 20px"
  button-outline-light:
    backgroundColor: "rgb(255 255 255 / 0.06)"
    textColor: "{colors.on-night}"
    rounded: "{rounded.md}"
    padding: "13px 20px"
  line-picker:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "9px 16px 9px 10px"
  nav-link:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  nav-link-current:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "32px"
  planner:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "32px"
  floating-chat:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    size: "60px"
---

# Design System: Dar El Wasl

## Overview

**Creative North Star: "The Network Map, at Night"**

The site is a metro map of company setup, set in Riyadh after dark. Setup reads as a network: three coloured lines (foreign investor, entrepreneur, GCC national) leave the same first station, take their own stops, meet at commercial registration and run together to "Open for business", where a purple circle line (PRO/GRO) carries on. Stations are steps, interchanges are steps every route shares, and a line's colour tells you whose journey it is.

The December 2026 upgrade put that map inside a corporate frame, because the owner wanted the site to read as an established firm next to competitors. The frame has five parts:
- **Real photographs of Riyadh**: the King Abdullah Financial District at night, its metro station, and Kingdom Centre at sunset.
- **A night-navy band** at the top and bottom of every page.
- **A contact top bar and a grouped Services menu.**
- **A setup planner** that turns three answers into a WhatsApp message.
- **A strip of the authorities we file with**, listed by name.

Inside the frame, pages stay white and typographic so the map stays the loudest thing.

What we still refuse:
- Invented proof: client counts, years, logos, reviews or awards that the owner has not supplied.
- Government logos, and any wording that suggests a partnership with an authority.
- Handshake and people stock photos.
- Glass cards and kicker labels above headings.
- Anything that implies speed or a guaranteed result.

**Key Characteristics:**
- White pages with navy ink, bookended by night-navy photo bands (hero and closing call to action) and a night footer.
- Four line colours used only for routes, plus a three-line band that runs along the foot of every dark hero.
- One family (Readex Pro, variable) for Latin and Arabic, set heavier (650 headings, 380 body) for a firmer, more corporate voice.
- Cards with 16px radius and soft, deep shadows on white or tint; flat everywhere else.
- Logical CSS properties throughout so Arabic and Urdu (RTL) can follow without a rewrite.

## Colors

Navy ink on white paper, a deeper night navy for photo bands, and four transit-line colours that each mean one thing.

### Primary
- **Logo Navy** (#1f2147): headings and body text, primary buttons, interchange capsules (`--ink`).
- **Night** (#10122b): the top bar, photo washes, the split band, the PRO/GRO field and the footer (`--night`, also `--navy-field`). Text on it is white or **Night Mist** (#c3c6e2).

### Secondary
- **Investor Blue** (#0b6bcb): the foreign investor line. Also the focus ring and text caret on white.
- **Entrepreneur Orange** (#d45f0c): the entrepreneur line only.
- **GCC Green** (#00875a): the GCC national line only.

### Tertiary
- **Circle Line Purple** (#7b3fa0): PRO/GRO only.
- **WhatsApp Teal** (#128c7e): the floating chat button only. It signals "WhatsApp" at a glance, and it is a different hue from GCC Green so it never reads as a route.

### Neutral
- **Ink Slate** (#44476d) and **Ink Mist** (#62658a): secondary text, notes, breadcrumbs on white.
- **Hairline** (#e3e4ee) and **Hairline Strong** (#cfd2e0): rules, card borders, inputs.
- **Unlit Track** (#d8dae6): map lines that are not the selected route.
- **Paper** (#ffffff) and **Paper Tint** (#f2f3f8): the page and the tinted bands.

### Named Rules
**The Colour Is a Line Rule.** Blue, orange, green and purple appear only as a route: a line, a station ring, a roundel, a card's top edge for that route, or the line band. They never fill a button or a section background. The floating chat button's teal is the one non-route accent.

**The One Route Lit Rule.** On a map only the selected line is in colour; the other lines drop to Unlit Track.

**The Wash Rule.** A photo never carries text without a night-navy wash: at least 0.9 opacity behind the text column, falling to 0.15–0.4 on the far side so the city still shows.

## Photography

Real, licensed photographs of Riyadh, used as atmosphere behind type, never as decoration inside cards.
- **KAFD at night** (CC0, Kolaiel): the home hero, inner page heroes and the share card.
- **KAFD metro station** (CC0, Kolaiel): the "why us" split and some inner heroes. It is a transit building, which ties the photos to the map.
- **Kingdom Centre at sunset** (CC BY-SA 4.0, B.alotaby): the closing call-to-action band.

Masters live in `assets/photos` at 2560px. `scripts/images.mjs` builds AVIF and WebP at 640–2560px, and `components/Photo.tsx` serves them with `srcset`. Brand signs (banks) are retouched out so no company appears to endorse us. Every photo's source, licence and changes are listed in `lib/photos.ts` and shown on the About page under "Photo credits". New photos must come with a licence that allows commercial use, and get a credit there.

## Typography

**Font:** Readex Pro (variable 160–700, self-hosted, Latin, Latin Extended and Arabic subsets).

### Hierarchy
- **Hero** (650, clamp 2.5–4.125rem, 1.02, −0.035em): the home H1, in two tones. The second clause is white at 60%.
- **Display** (650, clamp 2.375–4.25rem): inner page H1s (capped at 3.75rem in the page hero) and the closing call to action.
- **Headline** (650, clamp 1.75–2.75rem): section H2s.
- **Title** (650, 1.375rem): H3s, card titles.
- **Lede** (380, clamp 1.125–1.3125rem, max 60ch) and **Body** (380, 1.125rem, max 68ch).
- **Label** (500, 1rem): buttons, pickers, nav.
- **Group label** (600, 0.75rem, uppercase, +0.08em): only for groups of links, in the Services menu, the footer columns and the brand tagline.

### Named Rules
**The No Kicker Rule.** No small uppercase or coloured label above a heading. Group labels name a list of links; they never sit above a headline.

## Layout

Content sits in a centred column of 1280px plus gutters (clamp 20–48px). Sections breathe vertically (clamp 64–120px).

**Page frame:**
- Top bar: location, languages, email and WhatsApp. It shows only WhatsApp below 860px.
- Sticky white header: the brand with its tagline, a Services menu, four links and the WhatsApp button.
- Dark photo hero with the line band along its foot.
- White and tint sections.
- Photo call-to-action band.
- Night footer.

**Home order:**
1. Hero with the setup planner.
2. Authorities strip.
3. Route cards.
4. Network map in a card.
5. Services grid.
6. "Why us" photo split.
7. Activation.
8. PRO/GRO circle line.
9. FAQ.
10. Photo call to action.

**Breakpoints:**
- **1101px and up:** the map is shown.
- **1060px and below:** the header collapses into Menu, the hero planner stacks under the copy, and the authorities strip stacks.
- **960px and below:** cards go to one or two columns.
- **600px and below:** the WhatsApp button moves into the menu.

## Elevation & Depth

Cards and the planner float. Everything else stays flat with hairlines.
- **shadow-1** (`0 1px 2px rgb(16 18 43 / 0.05), 0 12px 32px -16px rgb(16 18 43 / 0.22)`): resting cards, the map card, the activation panel.
- **shadow-2** (`0 2px 6px … 0.08, 0 28px 64px -24px rgb(16 18 43 / 0.5)`): the hero planner, the open Services menu, route cards on hover.

## Components

### Buttons
- **Primary**: navy fill. Used for the WhatsApp actions on white.
- **Light**: white fill, navy label. The primary action on dark bands.
- **Ghost** and **Outline light**: secondary actions on white and on dark.
- **Labels are fixed:** "Start on WhatsApp" in the header, "Send on WhatsApp" in the planner, "Send this route on WhatsApp" when a route is in context, "Message us on WhatsApp" otherwise.

### Services menu
A disclosure button opens a panel under the header. It has three link groups (Company setup, After setup, Connecting services), each link with a one-line detail, and a tint aside with a WhatsApp button.
- **Opening:** hover with a short delay on pointer devices; click and keyboard everywhere.
- **Closing:** Escape returns focus to the button; a click outside also closes it.
- **Below 1060px:** the groups render inline in the mobile menu.

### Setup planner
A white card with four route roundels (the fourth, "Not sure yet", is grey), an activity field and a stage select. On submit it composes a WhatsApp message and opens it; nothing is sent to or stored by the site. Without JavaScript it still opens WhatsApp with the activity text.

### Authorities strip
A hairline grid of the bodies we prepare filings for. Each tile shows the Arabic name, then the English name or acronym, then what we do there. Names only, no logos, with the line "independent firm, not affiliated with these authorities."

### Route card
A white card with a 6px top edge in the route colour. It holds:
- The route's mini line and stop count.
- The title (the whole card is the link).
- The summary.
- The key registration.
- Two "who it is for" points with roundels.

Hover lifts it by 3px.

### Services grid card
A night-navy icon tile, a title link that makes the whole card clickable, a short description and "Learn more". The icons are drawn from the map's own parts (lines, stations, loops).

### Line band
Three 4px stripes (blue, orange, green) along the foot of every dark hero, with one white interchange capsule at 14%. The footer opens with the same band plus purple.

### Signature: the network map
SVG at 1280×368 with 8px lines and 4px station rings, now framed in a card on the tint. The selected line redraws over 1.1s, then its stations light in order. Under reduced motion it draws instantly.

### Floating chat
A 60px WhatsApp Teal circle fixed to the bottom inline-end corner on every page, with a soft halo.

## Do's and Don'ts

### Do:
- **Do** use a line colour only for its route, and keep one route lit at a time on a map.
- **Do** put a night wash behind any text on a photo, strongest behind the text column.
- **Do** credit every photo on the About page and keep `lib/photos.ts` in step.
- **Do** use the fixed WhatsApp labels.
- **Do** use logical properties so the RTL version needs no new CSS.

### Don't:
- **Don't** add stats, client logos, reviews or awards until the owner supplies real ones.
- **Don't** use government logos or say "partner" about an authority.
- **Don't** fill buttons or sections with a line colour.
- **Don't** add kicker labels above headings.
- **Don't** use people or handshake stock photography.
- **Don't** imply speed or guaranteed timelines.
- **Don't** introduce a second typeface; Readex Pro covers Latin and Arabic.
