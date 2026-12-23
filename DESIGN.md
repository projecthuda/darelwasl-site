---
name: Dar El Wasl
description: The written checklist, in Riyadh light. One series of still lifes (the firm's paper, folders, seal and doorways in hard sun falling through a Najdi screen as diamonds) sets the colours, and large light type and paper-like documents carry the pages.
colors:
  night: "#00123c"
  night-2: "#12255c"
  on-night: "#ffffff"
  on-night-2: "#c0cbee"
  day: "#a9c8f8"
  ink: "#171a42"
  ink-2: "#454b78"
  ink-3: "#5b618b"
  paper: "#ffffff"
  sky: "#dbe7fa"
  sky-2: "#eef4fd"
  stone: "#f1e6d2"
  rule: "#dde2f0"
  rule-2: "#b9c3de"
  blue: "#1351bd"
  blue-2: "#0d3f98"
  wa: "#25d366"
  wa-2: "#1fbe5b"
  wa-ink: "#071238"
  chat: "#d5f7df"
typography:
  display:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.625rem, 1.35rem + 4.6vw, 5.25rem)"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  page-title:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.375rem, 1.35rem + 3.6vw, 4.25rem)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.038em"
  page-title-compact:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.375rem, 1.35rem + 2.2vw, 3.375rem)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 1.3rem + 2.7vw, 3.625rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.036em"
  subheadline:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.625rem, 1.25rem + 1.5vw, 2.5rem)"
    fontWeight: 330
    lineHeight: 1.14
    letterSpacing: "-0.034em"
  title:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem)"
    fontWeight: 380
    lineHeight: 1.2
    letterSpacing: "-0.026em"
  message:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.25rem, 1.12rem + 0.55vw, 1.5rem)"
    fontWeight: 350
    lineHeight: 1.62
    letterSpacing: "-0.018em"
  lede:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem)"
    fontWeight: 340
    lineHeight: 1.52
  body:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 370
    lineHeight: 1.62
  reading:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 370
    lineHeight: 1.68
  heading:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.014em"
  subheading:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 450
    lineHeight: 1.2
    letterSpacing: "-0.022em"
  text:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 370
    lineHeight: 1.55
  label:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  small:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 370
    lineHeight: 1.55
  caption:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 370
    lineHeight: 1.45
rounded:
  bullet: "2px"
  tick: "6px"
  sheet: "8px"
  card: "14px"
  form: "20px"
  pane: "28px"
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
  button-send:
    backgroundColor: "{colors.wa}"
    textColor: "{colors.wa-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 22px"
  button-send-hover:
    backgroundColor: "{colors.wa-2}"
    textColor: "{colors.wa-ink}"
  button-ghost:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  message-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.form}"
    padding: "30px"
  message-blank:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.blue-2}"
    rounded: "{rounded.sheet}"
  route-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "36px"
  tick-box:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.tick}"
    size: "22px"
  bubble-in:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "12px 16px"
  bubble-out:
    backgroundColor: "{colors.chat}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "12px 16px"
  in-short:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pane}"
    padding: "40px"
  note:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
---

# Design System: Dar El Wasl

## Overview

**Creative North Star: "The written checklist, in Riyadh light."** What a client buys is a piece of paper that says what happens next. The site photographs that paper, and everything that goes with it, as real objects in hard sun. The light falls through a Najdi screen and lands as diamonds, the shape of the logo. The page then behaves like the paper: sheets, ticked boxes, plain sentences, the Arabic term beside the English one.

The register is an established firm that is simple to deal with: big pictures, large light type, one action, and clear space between one thing and the next. Every page opens on night and ends on the night footer; in between, each section is its own field of colour with its own heading.

**Key characteristics:** a single series of artwork; light type at large sizes; full-width fields of night, sky, stone and white, never two alike in a row; documents that look like the firm's own paper; WhatsApp green for sending only; one motion idea.

It refuses: stock handshakes, skyline collages, icon-card grids, stat counters, drawn diagrams, an all-white page, eyebrows above headings, text on pictures, anything lying on top of anything else.

## Colors

Colours are taken from the pictures.

### Primary
- **Night** `#00123c`: the shade in the renderings. Header, page tops, PRO/GRO, guides, footer. **Night 2** `#12255c` marks the current page in the header.
- **Blue** `#1351bd`: the ticked box, links, step figures, the diamond bullet. **Blue 2** `#0d3f98` is the words filled into the message.

### Secondary
- **Sky** `#dbe7fa`: paper in the shade. Section fields, the "In short" panel, the shaded steps, the blanks. **Sky 2** `#eef4fd`: the conversation's ground, table heads, menu hover.
- **Stone** `#f1e6d2`: limestone. The close of every page, activation on Home, and notes.
- **Day** `#a9c8f8`: blue's stand-in on night (ticks, focus, current link in the phone menu).

### Tertiary
- **WhatsApp green** `#25d366` (hover `#1fbe5b`) with `#071238` type: anything that opens WhatsApp. **Chat** `#d5f7df`: the visitor's side of the example conversation.

### Neutral
- **Ink** `#171a42`, **Ink 2** `#454b78` (secondary text), **Ink 3** `#5b618b` (small print on white and Sky 2). **Rule** `#dde2f0` on white, **Rule 2** `#b9c3de` on sky and between large rows. On night: white and `#c0cbee`, rules in white at 14 to 20 percent.

### Contrast
Ink on white 16.6. Ink 2 on white 8.3, on sky 6.7. Ink 3 on white 6.0, on Sky 2 5.4. Blue on white 7.1, on sky 5.7. On-night 2 on night 11.3. Green button type 9.2 (hover 7.4).

### Named rules
- **Green sends.** Green appears only on controls that open WhatsApp, and in the visitor's own message bubble.
- **Night pictures end in night.** A rendering for the night field settles to exactly `#00123c` at every edge (`grade.py`), so it needs no mask and no border.
- **Neighbours differ.** Two sections in a row never share a colour, and the close never shares the footer's.

## Typography

Readex Pro (variable, self-hosted, covers Arabic) is the only face. Headings are 300 and large; the size does the work that weight did before. Body is 370. 450 to 500 marks labels, names and buttons.

### Hierarchy
- **Display** (home H1) 42 to 84px, 1.02, -0.042em.
- **Page title** 38 to 68px; compact page tops (guides, FAQ) stop at 54px.
- **Headline** (H2) 32 to 58px, at most 16ch in section heads. **Subheadline** 26 to 40px: guide sections, sheets, picture rows, the lead review.
- **Title** 22 to 28px, 380 to 400: sheet names, tiles, steps.
- **Message** 20 to 24px, line height 1.62 so the blanks have room.
- **Lede** 18 to 21px, 34em at most. **Body** 17px; guides 18px at 700px. **Text** 16px in cards and tables, **label** 15px, **small** 14px at 44em at most, **caption** 13px for photo credits and the phone table head only.

### Named rules
- Sentence case everywhere. No eyebrow or kicker above a heading.
- Arabic terms sit at the far end of their line in Ink 3, `lang="ar" dir="rtl"`, never letterspaced.
- Tabular figures throughout.

## Layout

Text and pictures sit on a 1280px measure with a fluid gutter (20 to 64px); only fields of colour run to the window edge. Section heads put the H2 at the left and the lede at the right, on one baseline.

**One thing at a time.** These rules hold on every page and at every width; `scripts/check-separation.mjs` tests them.
- **Nothing overlaps.** No card, caption or text lies on a picture, and nothing is pulled over its neighbour with a negative margin.
- **Heading first.** A section opens with its heading, then its picture, then the rest. A picture never opens a section.
- **Pictures are framed.** On the measure, with rounded corners (`--r-pane`) and space on all sides. A photograph's credit sits underneath it.
- **Three distances.** `--pad` (88 to 152px) above and below a section, `--pad-head` (44 to 76px) under its heading, `--pad-part` (44 to 88px) between a picture and what comes next. Rows in a list have at least 14px above and below.
- **Say it once.** Home shows the authorities' logos in one band and leaves them out of its checklists. The close has one question and one button; contact details are in the footer.

Breakpoints: 1100 (menu), 1000 (hero, split sections, page tops and the close), 980 (route sheets), 900 (conversation), 820 (tables, logos). The message card lays out its button by its own width. Below 980 the three route sheets slide sideways with snap. Below 1000 every picture comes after the text it belongs to. Logical properties throughout, for Arabic and Urdu.

## Elevation & Depth

Paper lies on surfaces. `--lay` (three soft, offset layers in night) is for sheets and the comparison table. The message card has one deep shadow because it is the thing to use on its screen. The menu opens above everything with its own. Nothing else has a shadow, except a 1px one under chat bubbles.

## Shapes

Tick box 6px, sheets and blanks 8px, cards and notes 14px, message card and menu 20px, picture panes and large panels 16 to 28px, pills for actions. Bubbles have one tight 6px corner on the speaker's side. The bullet is a small diamond.

## Components

### Send button
Green pill, 48px high (58px large, 44px small), glyph and label. Full width inside the message card on phones.

### Message card (signature)
The first WhatsApp message as a sentence with three blanks: two native selects on sky and one text field with an outline until it is filled. It writes the exact message WhatsApp opens with. The choice is shared with the conversation below through `lib/message.ts`.

### Example conversation (signature)
Four steps at the left, each held beside its part of the conversation at the right. The first bubble repeats the visitor's own sentence and the first reply follows the route they picked. One short exchange per step. Labelled as an example.

### Route sheets (signature)
Three outlined sheets laid out like the printed checklist, below the picture of the three doorways. Steps that only one route has are shaded sky, and neighbouring shaded steps read as one block. Every step is one row of one height, the name only (the Arabic terms are on each route's own page); a shorter route is a shorter sheet. Three across from 980px, a sideways slide below that.

### Page top
Night, breadcrumb, H1, lede at the left; the picture at the right in a 6/5 frame (narrower on compact tops), with night below it before the next section starts. Below 1000px the picture follows the text. Real photographs carry a caption and credit underneath; renderings carry none.

### Official logos
Set by optical height, never recoloured or boxed. The two longest lockups (ZATCA, SAIP) take a full row on phones so their lettering stays readable. On Home they appear once, in the band under the hero. On white directly; on night inside one white panel. The independence line always accompanies them.

### Lists
Ticked checklist (blue box, hairlines, the authority's logo at the end of its line) for what the firm delivers or confirms, the same list with open boxes for what the client brings or has to do, numbered steps, diamond bullets, ruled link rows.

### Comparison table
Night head, ticks in blue boxes, dashes for steps a route does not have. On phones the summaries drop out and all three routes stay in view.

### Guides
Each guide is a printed booklet with its own cover (`cover0` to `cover12`): the cover opens the page and stands for the guide in lists, related links and share cards. Reading column with a sticky contents list that marks the current section (CSS `scroll-target-group`). Tables stack into labelled lines on phones.

### Close
On stone: one question and one button beside the open doorway in its frame.

### Share cards
One per page (`scripts/og.mjs`): the page's heading on night beside its picture. No authority logos. Night pictures stand whole on the card, the others in the site's 6/5 frame, so printed words are never cut.

## Artwork

**The series.** Modelled and rendered in Blender for this site (`assets/art/scenes`), masters in `assets/art`, credited as renderings on the About page. Five materials: white paper with a slight tooth, coloured card, polished steel, limestone, mud plaster. One hard warm sun, blue sky fill, diamonds of light that are large, few and soft at the edge; more than about six reads as a chessboard. Only the firm's own paper appears: never a government certificate, seal or emblem, never a person.

**Plaster.** Walls are built like walls: mud plaster with straw, trowel marks and worn edges (`plaster()` and `handmade()` in `kit.py`), timber rain spouts, long shadows. A smooth peach wall reads as plastic.

**Room.** Cards and booklets lie side by side with ground between them, never fanned over each other. The light stays on the subject and leaves the ground around it plain.

**Resting.** Everything lies on the table or on the sheet below it (`lay()`), with its shadow touching it. A shadow standing clear of its object means it floats.

**Cropping.** A picture with words in it is shown whole; a crop never cuts a label in half. A page does not repeat its top picture directly below.

**The photographs.** Three real views of Riyadh (Wikimedia Commons, credited) for the route pages, More services, About and Contact, given one grade by `scripts/grade-photos.py`: navy shade, limestone light. Photographs of the firm's own people and office replace them as soon as the owner supplies some.

## Motion

One idea: messages arrive and boxes tick as they scroll into view (scroll-driven, `animation-timeline: view()`). Elsewhere only small responses: arrows move 5px, a tile's picture grows 3.5 percent, a plus turns into a minus. Without support or with reduced motion everything is simply in place.

## Do's and Don'ts

### Do
- Tick a box only for what the firm delivers or confirms; use an open box for what the client still has to bring, and a diamond bullet for rules.
- Give every page a picture from the series or a real photograph, in its frame with room around it.
- Keep headings light and large, and short enough for three lines on a phone.
- Write in the client's words; put the Arabic term beside official documents.
- Keep the independence line with every group of logos.

### Don't
- Don't draw diagrams, icons-in-circles or illustrations.
- Don't put text, a card or a caption on a photograph or rendering.
- Don't let two sections in a row share a colour, or a picture touch the section before it.
- Don't use green for anything but sending.
- Don't bold a heading to make it louder; make it larger or give it space.
- Don't publish prices, durations, client counts or credentials that the owner has not supplied.
