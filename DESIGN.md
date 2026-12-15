---
name: Dar El Wasl
description: Business setup in Saudi Arabia, drawn as a transit network on white.
colors:
  ink: "#1f2147"
  ink-2: "#44476d"
  ink-3: "#62658a"
  rule: "#e3e4ee"
  rule-2: "#cfd2e0"
  paper: "#ffffff"
  paper-2: "#f2f3f8"
  muted-line: "#d8dae6"
  line-blue: "#0b6bcb"
  line-orange: "#d45f0c"
  line-green: "#00875a"
  line-purple: "#7b3fa0"
  on-navy-2: "#c9cbe3"
typography:
  display:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.25rem, 1.3rem + 3.9vw, 4.125rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 2.2vw, 2.625rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.5vw, 1.3125rem)"
    fontWeight: 350
    lineHeight: 1.55
  body:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 350
    lineHeight: 1.6
  label:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.2
  small:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 350
    lineHeight: 1.5
rounded:
  sm: "8px"
  md: "10px"
  lg: "14px"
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
  button-ghost-hover:
    backgroundColor: "{colors.paper-2}"
  button-on-navy:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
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
    padding: "8px 12px"
  nav-link-current:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
  aside-panel:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# Design System: Dar El Wasl

## Overview

**Creative North Star: "The Network Map"**

The site is a printed metro map you can talk to. Company setup in Saudi Arabia reads as a network: three coloured lines (foreign investor, entrepreneur, GCC national) leave the same first station, take their own stops, meet at commercial registration, and run together to "Open for business", where a purple circle line (PRO/GRO) carries on. Every page borrows that grammar: stations are steps, interchanges are steps every route shares, a line's colour tells you whose journey it is.

The ground is white paper with navy ink taken from the logo. Colour shows up only as a line. Pages are quiet and typographic so the map can be the one loud thing; the map draws itself once when the page loads and when the visitor picks a line, and never moves again on its own. The voice is structure and predictability, never speed.

Rejected on purpose: gradient heroes, stock photography of skylines and handshakes, glass cards, kicker labels above headings, icon-grid feature rows, and any visual that suggests fast or guaranteed outcomes.

**Key Characteristics:**
- White ground, navy ink, four line colours used only as lines and station markers.
- One family (Readex Pro, variable) for everything, Latin and Arabic.
- Octilinear map geometry (0° and 45°) with rounded bends, capsule interchanges and round stations.
- Flat surfaces separated by hairline rules and one tint, with a navy field for the PRO/GRO section and the closing call to action.
- Logical CSS properties throughout so Arabic and Urdu (RTL) can follow without a rewrite.

## Colors

Navy ink on white paper, with four transit-line colours that each mean one thing.

### Primary
- **Logo Navy** (#1f2147): all headings and body text, primary buttons, interchange capsules, and the navy field sections (`--ink`, `--navy-field`).

### Secondary
- **Investor Blue** (#0b6bcb): the foreign investor line. Also the focus ring and text caret, because it is the network's first line.
- **Entrepreneur Orange** (#d45f0c): the entrepreneur line only.
- **GCC Green** (#00875a): the GCC national line, and the "No investment stops" note when that line is lit.

### Tertiary
- **Circle Line Purple** (#7b3fa0): PRO/GRO only, as the loop off "Open for business" on the map, the circle on the navy section, and the ring on the last stop of a route strip.

### Neutral
- **Ink Slate** (#44476d): secondary text, ledes, nav links (`--ink-2`).
- **Ink Mist** (#62658a): muted notes, unlit map labels, breadcrumbs (`--ink-3`).
- **Hairline** (#e3e4ee) and **Hairline Strong** (#cfd2e0): rules, table and list dividers, ghost borders (`--rule`, `--rule-2`).
- **Unlit Track** (#d8dae6): map lines and stations that are not the selected route (`--muted-line`).
- **Paper** (#ffffff) and **Paper Tint** (#f2f3f8): the page, and the one tinted band and aside panel (`--paper`, `--paper-2`).
- **On-Navy Mist** (#c9cbe3): secondary text on the navy field (`--on-navy-2`).

### Named Rules
**The Colour Is a Line Rule.** Blue, orange, green and purple appear only as a route: a line, a station ring, a roundel in a picker or a mini line. They never fill a card, a button or a section background.

**The One Route Lit Rule.** On a map only the selected line is in colour; the other lines drop to Unlit Track. Two lit lines at once means the visitor can no longer read their route.

## Typography

**Display, Body and Label Font:** Readex Pro (variable 160–700, self-hosted, Latin, Latin Extended and Arabic subsets), falling back to system-ui. A geometric sans with an Arabic companion, so the RTL version keeps the same voice.

### Hierarchy
- **Display** (600, clamp 2.25–4.125rem, 1.04, −0.032em): one H1 per page. Home hero up to 30ch, inner pages up to 22ch.
- **Headline** (600, clamp 1.75–2.625rem, 1.12, −0.022em): section H2s.
- **Title** (600, 1.375rem, 1.3, −0.01em): H3s, stop names, service names.
- **Lede** (350, clamp 1.125–1.3125rem, 1.55, max 60ch): the paragraph under an H1 or H2, in Ink Slate.
- **Body** (350, 1.125rem, 1.6, max 68ch): running text. Tabular numerals are on by default.
- **Label** (500, 1rem, 1.2): buttons, pickers, active nav item, map station names (16px in the SVG).
- **Small** (350, 0.9375rem): stop details, notes, footer text.

### Named Rules
**The No Kicker Rule.** No small uppercase or coloured label above a heading. The heading says it; if it cannot, rewrite it.

## Layout

Content sits in a centred column of 1280px plus gutters (`--gutter`: clamp 20–48px). Sections breathe vertically (clamp 64–120px), and the spacing scale runs 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.

Recurring compositions: a two-column split for explanation and checklist (sticky left column on wide screens); a 4-up stop row under the home map; a comparison table that becomes stacked cards below 760px; a FAQ split with the heading on the left; a route page with content and a sticky aside panel.

The map is desktop-only at 1101px and up. At 1100px and below it is replaced by a vertical "train door" strip of stops and a top bar with the line picker and the send button. The header collapses into a Menu button at 1180px, and its WhatsApp button moves inside the menu at 600px.

## Elevation & Depth

Flat. Depth comes from hairlines, the Paper Tint band and the navy field, not shadows.

**Shadow Vocabulary:**
- Primary button hover (`0 6px 18px -8px rgb(31 33 71 / 0.55)`): a short lift to confirm the press target.
- Open mobile menu (`0 18px 30px -24px rgb(31 33 71 / 0.35)`): separates the dropped menu from the page beneath.
- Station rings (`0 0 0 4px paper, 0 0 0 9px purple`): not a shadow. Draws the PRO/GRO ring around the last stop of a strip.

## Shapes

Gently rounded and drawn from the map: buttons at 10px, nav items and small controls at 8px, the aside panel at 14px. Pickers and line roundels are full pills and circles. Interchanges are always capsules (a rounded rectangle that spans the parallel lines), stations are always circles, and map bends are rounded corners on 45° diagonals, never curves at other angles.

## Components

### Buttons
Plain and confident; one solid action per view.
- **Primary** (navy fill, white label, 10px radius, 13×20px padding, 1.5px navy border): the WhatsApp actions. Hover deepens to #2c2f62 with the short lift shadow; active nudges down 1px.
- **Ghost** (transparent, navy label and border): secondary actions such as "Compare all routes". Hover fills with Paper Tint.
- **On navy** (white fill, navy label): the only button on navy fields.
- **Small** (9×14px padding, 0.9375rem): inline actions in service lists.
- Labels are fixed: "Send this route on WhatsApp" when a route is in context, "Message us on WhatsApp" otherwise.

### Line picker
Pill chips with a coloured roundel. Unselected: Hairline Strong border, Ink Slate text. Selected (`aria-pressed`): border in the line colour, a 9% tint of it as fill, navy text, weight 500. On desktop the picker sits inside the map as its key; on smaller screens it sits in the bar above the strip.

### Navigation
Text links in Ink Slate with 8px radius; hover and the current page get Paper Tint and navy text, and "Setup routes" stays current on every route page. On small screens the menu drops below the header with full-width rows split by hairlines; Escape closes it and returns focus to the Menu button.

### Signature: the network map
SVG at 1280×368 with 8px lines and 4px station rings. The selected line redraws over 1.1s (ease-out `cubic-bezier(0.16, 1, 0.3, 1)`), then its stations light in order, 120ms apart. Unlit lines can be clicked to select them. The purple circle line leaves "Open for business" with three stops: Renewals, Visas, Portals. Under reduced motion it draws instantly.

### Route strip and spur
A vertical list of numbered stations on a line, used on mobile and on route pages. Shared stops show as capsules and the last stop carries the purple ring. A spur is the same device branching off one interchange (Activation) to list its sub-steps.

### Comparison table and mini line
Three columns under a coloured top rule per route. The "Stops to open for business" row is drawn as a mini line of dots, with shared stops as small capsules.

### Aside panel
Paper Tint, 14px radius, 32px padding, sticky on wide screens: "What we need from you", "What you get", and the send button.

## Do's and Don'ts

### Do:
- **Do** use a line colour only for its route (blue investor, orange entrepreneur, green GCC, purple PRO/GRO).
- **Do** keep one route lit at a time, with every other line in Unlit Track (#d8dae6).
- **Do** draw new diagrams on the 0° and 45° grid, with capsules for shared steps and circles for single steps.
- **Do** use logical properties (`margin-inline-start`, `inset-inline`) so the RTL version needs no new CSS.
- **Do** keep body text at weight 350 on white, and ink at #1f2147 or #44476d for anything that must be read.
- **Do** use the fixed WhatsApp labels: "Send this route on WhatsApp" or "Message us on WhatsApp".

### Don't:
- **Don't** fill cards, buttons or backgrounds with a line colour.
- **Don't** add kicker or eyebrow labels above headings.
- **Don't** use photography, gradients, glass effects or decorative shadows.
- **Don't** animate the map more than once per selection, or loop any motion.
- **Don't** imply speed or guaranteed timelines in copy or visuals.
- **Don't** introduce a second typeface; Readex Pro covers Latin and Arabic.
