---
name: Dar El Wasl
description: Company setup in Saudi Arabia, written as the visitor's first WhatsApp message with their route drawn beneath it, on white paper.
colors:
  ink: "#1f2147"
  ink-2: "#44476d"
  ink-3: "#62658a"
  ink-hover: "#33366e"
  paper: "#ffffff"
  paper-2: "#f2f3f8"
  rule: "#e3e4ee"
  rule-2: "#cfd2e0"
  unlit: "#d8dae6"
  night: "#10122b"
  on-night: "#ffffff"
  on-night-2: "#c3c6e2"
  focus-night: "#9cc7ff"
  blue: "#0b6bcb"
  orange: "#d45f0c"
  green: "#00875a"
  purple: "#7b3fa0"
  purple-night: "#a46bc7"
  wa: "#0e7a6e"
  wa-2: "#0a6157"
typography:
  display:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.375rem, 1.3rem + 4vw, 4.25rem)"
    fontWeight: 650
    lineHeight: 1.04
    letterSpacing: "-0.032em"
  page-title:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.125rem, 1.3rem + 3vw, 3.75rem)"
    fontWeight: 620
    lineHeight: 1.04
    letterSpacing: "-0.032em"
  message:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 0.95rem + 3.4vw, 3.5rem)"
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: "-0.024em"
  message-compact:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.5rem, 1rem + 2vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: "-0.024em"
  headline:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem)"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.022em"
  quote-lead:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.5rem, 1.05rem + 1.8vw, 2.375rem)"
    fontWeight: 500
    lineHeight: 1.28
    letterSpacing: "-0.018em"
  offer:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.375rem, 1.1rem + 1.2vw, 2.125rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.018em"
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
  item-title:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 550
    lineHeight: 1.2
  small:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 380
    lineHeight: 1.5
  caption:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 380
    lineHeight: 1.4
  stop-number:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  none: "0px"
  pill: "999px"
  ring: "50%"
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
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(64px, 9vw, 120px)"
  max: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-send:
    backgroundColor: "{colors.wa}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "15px 28px"
  button-send-hover:
    backgroundColor: "{colors.wa-2}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  button-ghost-hover:
    backgroundColor: "{colors.paper-2}"
  button-small:
    typography: "{typography.small}"
    padding: "8px 16px"
  line-picker:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "9px 16px 9px 10px"
  nav-link:
    textColor: "{colors.ink-2}"
    padding: "10px 12px"
  nav-link-current:
    textColor: "{colors.ink}"
  sentence-form:
    textColor: "{colors.ink}"
    typography: "{typography.message}"
  route-band:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink-2}"
  letter:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    padding: "clamp(24px, 3vw, 40px)"
  poster-caption:
    textColor: "{colors.ink-2}"
    typography: "{typography.caption}"
    padding: "12px 0"
  night-field:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
---

# Design System: Dar El Wasl

## Overview

**Creative North Star: "The Message on the Line"**

The visitor's first WhatsApp message is the page. The home page opens on a sentence the visitor completes in place, set larger than the headline above it, and the route that sentence implies is drawn beneath it as one continuous stroke from first call to open for business. Everything else on the site is the same drawing at other scales: a timetable of the three routes, a network map, a circle line for ongoing PRO/GRO work, a spur of activation stops. The material is a printed transit diagram on white paper: navy ink from the logo, route colours that only ever draw, and night used as a flat field that owns a whole band.

The system is deliberately quiet so the line can carry the colour. Structure comes from 1px hairlines, a pale flat tint and generous section rhythm, never from cards, shadows or gradients. Photographs of Riyadh hang like platform posters: flat, square-cornered, with the place and the photographer on a caption line beneath. One typeface, Readex Pro, speaks in sentence case everywhere; there are no eyebrows, no all-caps labels and no second family. Motion exists once, on purpose: when the visitor changes who they are, the line redraws and its stops light in order.

Confirmed rejections, from the owner-approved direction: the category default this site had drifted into (a washed skyline hero with a two-tone slogan, a badge row, a logo-style strip, a grid of identical icon cards), and anything that reads as AI-generated or templated.

**Key Characteristics:**
- White paper ground, navy ink (#1f2147), flat night bands (#10122b), one pale tint (#f2f3f8).
- Four route colours used only as lines, ticks, rings and underlines.
- WhatsApp teal (#0e7a6e) only on the send action.
- Readex Pro alone, sentence case, hierarchy by size and weight.
- Capsule buttons; rings and ticks for stops; square photos and rows.
- Flat throughout; one shadow, under menus that open over the page.

## Colors

A navy-on-white printed diagram where colour is reserved for the routes, and one teal is reserved for sending.

### Primary
- **Logo Navy** (#1f2147, `--ink`): all headings and body copy, primary buttons, current-page markers, generic process lines (first-reply steps, the activation spur, checklists), and the border of every shared-stop ring.
- **Navy Lifted** (#33366e): primary button hover only.

### Route lines
- **Foreign Investor Blue** (#0b6bcb, `--blue`): the foreign investor route; also the site's focus outline and text caret on paper.
- **Entrepreneur Orange** (#d45f0c, `--orange`): the entrepreneur route.
- **GCC Green** (#00875a, `--green`): the GCC national route.
- **Circle Line Purple** (#7b3fa0, `--purple`): the PRO/GRO circle line, and the outer ring that marks a route's terminal, where the circle line begins.
- **Circle Line Purple on Night** (#a46bc7): the circle line when it is drawn on a night field, lifted so the stroke holds against #10122b.

### Send
- **Send Teal** (#0e7a6e, `--wa`; hover #0a6157, `--wa-2`): WhatsApp's teal darkened so white text passes AA. Only on buttons that open WhatsApp with a written message.

### Neutral
- **Paper** (#ffffff, `--paper`): the ground of every page, and the fill inside every stop ring.
- **Pale Tint** (#f2f3f8, `--paper-2`): flat bands and panels: the route band under the hero, tinted sections, the example reply letter, the route page aside, ghost button hover.
- **Ink Slate** (#44476d, `--ink-2`): ledes, secondary text, the home H1 that states the offer, nav links at rest.
- **Ink Mist** (#62658a, `--ink-3`): muted text, placeholders, the dashed underline of an empty blank, the dashed ring of an unknown stop.
- **Hairline** (#e3e4ee, `--rule`) and **Hairline Strong** (#cfd2e0, `--rule-2`): 1px rules between rows, under the header, under poster captions; the stronger one where rows carry content (FAQ, offices, connecting services, table rows).
- **Unlit Track** (#d8dae6, `--unlit`): lines and stops that are not the selected route on the network map and in the timetable.
- **Night** (#10122b, `--night`): flat fields that own a whole band: the PRO/GRO section, the close, the footer. Text on it is white (#ffffff, `--on-night`) for headings and Night Mist (#c3c6e2, `--on-night-2`) for body; focus rings on it are Night Focus (#9cc7ff). Hairlines on night are white at 14 to 18 percent.

### Named Rules
**The Lines Only Rule.** Route colours draw: lines, ticks, stop rings, the 6px rule heading a timetable column, and the underline of a sentence blank. They never set text and never fill a surface. The single tint is a pressed line picker, which takes 9 percent of its line into paper as a state, not a surface.

**The Teal Means Send Rule.** Teal appears only on the button that sends a written message to WhatsApp: the hero form, a route's "Send this route", the close. Header and menu WhatsApp links are navy primary buttons, per-service links on the services page are ghost buttons, and footer and inline WhatsApp links are plain text.

**The Flat Night Rule.** Night is a flat field that owns a whole band from edge to edge. It is never a gradient, never a wash over a photo, never a card on paper.

## Typography

**Font:** Readex Pro (variable, weights 160 to 700, self-hosted with Latin and Arabic subsets), falling back to system-ui, -apple-system, Segoe UI, sans-serif. A plain, open sans with Arabic coverage built in, so the RTL version speaks with the same voice. Body copy sits at a light 380; headings at 650; tabular numerals throughout.

### Hierarchy
- **Display** (650, clamp(2.375rem → 4.25rem), 1.04, -0.032em): the closing band's heading and the default H1.
- **Page title** (620, clamp(2.125rem → 3.75rem), 1.04, max 22ch): inner page heroes.
- **Message** (500, clamp(1.75rem → 3.5rem), 1.32, -0.024em, max 21.5em): the first-message sentence on the home page, set larger than the H1 above it. **Message compact** (clamp(1.5rem → 2.5rem)) is the same sentence on the contact page.
- **Headline** (650, clamp(1.75rem → 2.75rem), 1.12, -0.022em): section H2s.
- **Quote lead** (500, clamp(1.5rem → 2.375rem), 1.28, max 34ch): the first review in the reviews section.
- **Offer** (600, clamp(1.375rem → 2.125rem), 1.2, Ink Slate, max 32ch): the home H1 that states the offer, deliberately quieter than the sentence beneath it.
- **Title** (650, 1.375rem, 1.3): H3s, connecting-service titles, the route head on the network map.
- **Lede** (380, clamp(1.125rem → 1.3125rem), 1.55, Ink Slate, max 60ch): the paragraph under a section heading.
- **Body** (380, 1.125rem, 1.6, max 68ch): running text.
- **Item title** (600, 1.0625rem): headings of items inside lists and grids: stops, steps, subheads, menu asides.
- **Label** (550, 1rem, 1.2): buttons. Nav links use the same size at 450, 550 when current.
- **Small** (380, 0.9375rem, 1.5): stop details, notes, the reassurance line under the send button.
- **Caption** (380, 0.875rem, 1.4): poster captions, the who-it-is-for line under each timetable column head, the legal line; stop names on the route band take it at 450.
- **Stop number** (600, 0.8125rem): the ordinal inside a 28px stop ring.

### Named Rules
**The One Voice Rule.** One family, sentence case everywhere. Hierarchy comes from size and weight alone: no all-caps, no positive tracking, no eyebrow or kicker above a heading, no second typeface.

## Layout

A single centred column: content max 1280px plus gutters of clamp(20px, 4vw, 48px), with logical (inline and block) properties throughout so Arabic and Urdu can mirror it. Sections breathe at clamp(64px, 9vw, 120px) of block padding; section heads cap at 760px and sit clamp(32px, 4vw, 56px) above their content. Spacing steps are 4, 8, 12, 16, 24, 32, 48, 64 and 96px.

Two-column splits are asymmetric grids with a clamp(32px, 6vw, 96px) gap: reply 6/5, activation 1/1 with a sticky left column, PRO/GRO 5/7, FAQ 4/8, route pages 7/4 with a sticky tinted aside. Rows of content are separated by hairlines (connecting services use a subgrid so titles, text and links align across rows), never boxed.

The header is sticky, 72px tall (64px on phones), white with a hairline beneath. The home page's first viewport is fixed by the direction: the offer H1, the sentence form, the send button with its reassurance, then the top edge of the pale route band.

Breakpoints are content-driven per component; the structural ones are 1060px (the nav collapses into a menu button), 1100px (the network map gives way to a vertical stop strip), 899/900px (the route band turns vertical and two-column splits stack) and 600px (phone header: icon-only menu button beside a short WhatsApp pill).

## Elevation & Depth

Flat. Depth comes from tonal layering (paper, pale tint, night) and 1px hairlines, not shadows.

**Shadow Vocabulary**
- **Lift** (`0 24px 48px -28px rgb(16 18 43 / 0.45)`, `--lift`): only under menus that open over the page, the services panel and the phone navigation.
- **Terminal ring** (`0 0 0 3px #ffffff, 0 0 0 5.5px #7b3fa0`): not elevation; a box-shadow used to draw the purple outer ring on a route's final stop in stop strips.

### Named Rules
**The One Lift Rule.** If it does not float over the page, it has no shadow. No glass, no backdrop blur, no gradients anywhere.

## Shapes

Three shapes carry the whole site. **Capsules** (fully round ends, 999px) for every button, the line picker, the menu button and route links; on a drawing, the same capsule is an interchange (network map interchanges, the PRO/GRO junction on the circle diagram, the close's "Open for business" terminal). **Rings** (50%) for stops: white inside, bordered in ink where routes share a stop and in the route colour on numbered lists. **Square** for everything else: photos, tinted panels, the letter, table rows and hairline rows. Lines are straight, horizontal or vertical, with round caps only inside the SVG drawings.

Focus outlines are 3px, offset 3px, in Foreign Investor Blue on paper and Night Focus on night; they follow capsule shapes on buttons and round the corners of a sentence blank.

### Named Rules
**The Stop Grammar Rule.** On a drawn line, a stop on one route only is a short tick off the line pointing at its label; a stop the routes share is a small white ring with a thick ink border; a stop not yet known is a dashed Ink Mist ring on the tint. Capsules belong to drawings, never to stops in lists or tables. Generic processes that are not routes (the first-reply steps, the activation spur, checklists) are drawn in ink.

**The Poster Rule.** A photo hangs flat and square-cornered at 21:9 (4:3 on phones), with a caption line beneath naming the place and the photographer, closed by a hairline. Nothing is ever set on a photo.

## Components

### Buttons
Capsules with a 1.5px border, label type, and a 1px press on active.
- **Primary** (navy, white text, 12px 22px): header WhatsApp pill, menu actions. Hover Navy Lifted (#33366e).
- **Send** (teal #0e7a6e, white text, large 15px 28px with a 20px chat icon): the one action that sends the visitor's message. Hover #0a6157. In the hero form it runs full width on phones under 560px.
- **Ghost** (transparent, navy border and text): secondary actions; hover takes the pale tint.
- **Small** (8px 16px, 0.9375rem) is a size, not a style.

### Header and navigation
White, sticky, hairline beneath. Nav links in Ink Slate turn navy on hover; the current page carries a 3px navy segment under its name (a 3px bar at its start in the phone menu). "Services" opens a panel of three groups plus a short aside with a primary button; the panel is the one place with Lift.

### The first message (signature)
The hero is a form written as a sentence: "Hello, [who you are] and want to set up a [what kind of] business in Saudi Arabia. [Where you are now]". Each blank is the visible words underlined in the selected route's colour (0.075em, thickening to 0.11em on hover) with a small chevron in the same colour; a transparent native select sits over the words so the picker opens on tap. The typed blank is an input with a matching underline, dashed in Ink Mist while empty. Below it, the send button and a one-line reassurance in Small. What the sentence says is exactly what WhatsApp opens with.

### Route band
A full-bleed pale band with a hairline on top. A head line ("The foreign investor route. 8 stops…") and a link, then the route drawn as one 6px stroke from the first stop to the terminal, never past it, with ticks and rings per the stop grammar and Caption-size names beneath. On phones it runs down the screen. When the visitor changes route, the stroke redraws over 1000ms and stops light in order 85ms apart; reduced motion shows the final state.

### Stop table
A timetable: stops down the side, one column per route, each headed by a 36×6px bar in its colour and the route name. Each route's 5px line runs down its column; a stop it skips shows 2px unlit track; its own stops are ticks toward the stop name; shared stops are 20px ink rings.

### Network map and line picker
On the routes hub and route pages: all three lines in unlit track with the selected one drawn in its colour, ticks for own stops, white capsules outlined in ink for interchanges, and the purple PRO/GRO circle line looping from "Open for business". The line picker is a row of capsules, each with a roundel (a 16px ring in the line's colour); pressed, the border takes the line colour and the fill a 9% tint. Under 1100px the map gives way to a numbered vertical strip.

### Stop lists and lines in ink
Numbered stops sit in 28px rings bordered in the route colour (ink for shared stops) on a 4px vertical line; the last stop adds a purple outer ring. The first-reply steps are an ink vertical line with 20px ink rings. The activation spur hangs off a 22px ink interchange ring, each item a 13px ink tick toward its name. The "common causes of delay" list uses 12px ink-outlined squares.

### Letter
The example reply: a square pale-tint panel, the mark and name over a hairline, body at 1.0625rem, list items with small ink rings. Captioned beneath in Ink Mist as an example.

### Rows
Connecting services, FAQ, offices: hairline-separated rows on paper, no boxes. FAQ items are native details with a navy chevron that turns over 220ms. Offices read like a bilingual station sign: English name, what it handles, Arabic name at the far end.

### Close
A night band: Display heading, a Night Mist paragraph, the send button and plain contact links, then the route lines running in from beyond the left edge and stopping at a white-outlined capsule terminal labelled "Open for business".

### Footer
Night, Small type, white group headings, Night Mist links that turn white with an underline on hover; the disclaimer under a faint white hairline.

### Sample note (preview builds only)
A dashed Ink Mist box above sample reviews stating they are samples. Sample reviews and this note never reach production.

## Do's and Don'ts

### Do:
- **Do** draw routes as lines: 6px on the route band and network map, 5px in the timetable, 4px in stop strips, with the 0.075em underline on a sentence blank.
- **Do** mark a stop on one route with a tick toward its label and a shared stop with a white ring bordered in ink (#1f2147); mark an unknown stop with a dashed Ink Mist (#62658a) ring.
- **Do** draw generic processes (reply steps, activation, checklists) in navy ink (#1f2147), not in a route colour.
- **Do** separate with 1px hairlines (#e3e4ee, #cfd2e0) and the pale tint (#f2f3f8) instead of cards.
- **Do** use night (#10122b) as a flat band edge to edge, with #c3c6e2 body text, white headings and #9cc7ff focus rings.
- **Do** make every button a capsule (999px) with a 1.5px border; navy for everything except the send, which is teal (#0e7a6e).
- **Do** hang photos as captioned posters: 21:9, square corners, place and credit beneath.
- **Do** use logical properties (inline and block) so the RTL version mirrors without new rules.
- **Do** give motion a final state: under reduced motion, lines and stops appear drawn and lit.

### Don't:
- **Don't** set text in a route colour or fill a surface with one; the pressed line picker's 9% tint is the only tint.
- **Don't** use teal for anything but sending a message; header WhatsApp links stay navy.
- **Don't** use gradients, glass or backdrop blur, or a shadow on anything that does not float over the page.
- **Don't** add eyebrows, kickers, all-caps labels, positive tracking or a second typeface.
- **Don't** set text on a photo, round its corners or wash it with night.
- **Don't** put capsules on stops in lists and tables; rings mark shared stops off the map.
- **Don't** rebuild the category default: a washed skyline hero with a two-tone slogan, a badge row, a logo strip, a grid of identical icon cards.
