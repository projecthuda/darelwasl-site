---
name: Wasl Arabia
description: The written checklist, in Jeddah light. Real photographs of Jeddah set the colours; nothing is rendered or generated; semibold headings, client logos and paper-like documents carry the pages.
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
typography:
  display:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.5rem, 1.5rem + 3.9vw, 4.375rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.034em"
  page-title:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.125rem, 1.4rem + 2.7vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  page-title-compact:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.125rem, 1.45rem + 1.9vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: "-0.026em"
  subheadline:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.1vw, 2.125rem)"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.026em"
  title:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.25rem, 1.12rem + 0.5vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  message:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.25rem, 1.12rem + 0.55vw, 1.5rem)"
    fontWeight: 350
    lineHeight: 1.62
    letterSpacing: "-0.018em"
  lede:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.0625rem, 1.02rem + 0.28vw, 1.25rem)"
    fontWeight: 370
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
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.014em"
  subheading:
    fontFamily: "Readex Pro, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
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
  route-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px 28px 32px"
  estimate-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pane}"
    padding: "40px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
  chip-chosen:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
  tick-box:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.tick}"
    size: "22px"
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

# Design System: Wasl Arabia

## Overview

**Creative North Star: "The written checklist, in Jeddah light."** What a client buys is a piece of paper that says what happens next, from a firm in Jeddah. The site shows both: the city in real photographs, the paper as objects in hard sun. The page then behaves like the paper: ruled lists, ticked boxes, plain sentences.

The register is an established corporate-services firm that is simple to deal with. The owner named the level: Corprights, Ibtdara, Arab Dreams, Analytix. What we take from them is structure, never their words or pictures: contact details on top, the city on the first screen, client logos under it, an index of licences and industries, a cost estimate by enquiry, a table of what is included, a guide to download. What we leave out: pop-ups, walls of text, calling an authority a partner.

**Key characteristics:** semibold headings; Jeddah on the first screen; clients straight after it; full-width fields of night, sky, stone and white, never two alike in a row; documents that look like the firm's own paper; WhatsApp green for sending only.

It refuses: stock handshakes, pop-ups, grids of icon cards, drawn diagrams, an all-white page, eyebrows above headings, text on pictures, anything lying on top of anything else.

## Colors

Colours are taken from the pictures.

### Primary
- **Night** `#00123c`: the city after dark. Top bar, first screens, the estimate, guides, table heads, footer. The header itself is white, so the full-colour mark reads between the two.
- **Blue** `#1351bd`: the ticked box, links, step figures, the diamond bullet. **Blue 2** `#0d3f98` is the words filled into the message.

### Secondary
- **Sky** `#dbe7fa`: paper in the shade. Section fields, the client count, the "In short" panel, the blanks. **Sky 2** `#eef4fd`: small panels inside a white sheet, table heads, menu hover.
- **Stone** `#f1e6d2`: limestone. The close of every page, how it works, what to have ready, and notes.
- **Day** `#a9c8f8`: blue's stand-in on night (ticks, focus, current link in the phone menu).

### Tertiary
- **WhatsApp green** `#25d366` (hover `#1fbe5b`) with `#071238` type: anything that opens WhatsApp.

### Neutral
- **Ink** `#171a42`, **Ink 2** `#454b78` (secondary text), **Ink 3** `#5b618b` (small print on white and Sky 2). **Rule** `#dde2f0` on white, **Rule 2** `#b9c3de` on sky and between large rows. On night: white and `#c0cbee`, rules in white at 14 to 20 percent.

### Contrast
Ink on white 16.6. Ink 2 on white 8.3, on sky 6.7. Ink 3 on white 6.0, on Sky 2 5.4. Blue on white 7.1, on sky 5.7. On-night 2 on night 11.3. Green button type 9.2 (hover 7.4).

### Named rules
- **Green sends.** Green appears only on controls that open WhatsApp, and in the visitor's own message bubble.
- **Neighbours differ.** Two sections in a row never share a colour, and the close never shares the footer's.

## Typography

Readex Pro (variable, self-hosted, covers Arabic) is the only face. Headings are 600 and stay a size where three lines fit a phone. Body is 370. 450 to 550 marks labels, names and buttons.

### Hierarchy
- **Display** (home H1) 40 to 70px, 1.06, -0.034em.
- **Page title** 34 to 56px; compact page tops (guides, FAQ, estimate) stop at 48px.
- **Headline** (H2) 28 to 44px, at most 20ch in section heads. **Subheadline** 24 to 34px: guide sections, picture rows.
- **Title** 20 to 24px: cards, list heads.
- **Message** 20 to 24px, line height 1.62 so the blanks have room.
- **Lede** 17 to 20px, 34em at most. **Body** 17px; guides 18px at 700px. **Text** 16px in cards and tables, **label** 15px, **small** 14px at 44em at most, **caption** 13px for photo credits and the phone table head only.

### Named rules
- Sentence case everywhere. No eyebrow or kicker above a heading.
- Arabic terms sit at the far end of their line in Ink 3, `lang="ar" dir="rtl"`, never letterspaced.
- Tabular figures throughout.

## Layout

Text and pictures sit on a 1280px measure with a fluid gutter (20 to 64px); only fields of colour run to the window edge. Section heads put the H2 at the left and the lede at the right, on one baseline.

**One thing at a time.** These rules hold on every page and at every width; `scripts/check-separation.mjs` tests them.
- **Nothing overlaps.** No card, caption or text lies on a picture, and nothing is pulled over its neighbour with a negative margin.
- **Heading first.** A section opens with its heading, then its picture, then the rest. A picture never opens a section.
- **Pictures are framed.** On the measure, with rounded corners (`--r-pane`) and space on all sides. The one exception is the home photograph, which fills its half of the first screen to the edge of the window. A photograph's credit sits underneath it.
- **Three distances.** `--pad` (80 to 128px) above and below a section, `--pad-head` (36 to 60px) under its heading, `--pad-part` (44 to 88px) between a picture and what comes next. Rows in a list have at least 14px above and below.
- **Say it once.** Home shows the authorities' logos in one band. The close has one question and one button; contact details are in the footer.

Breakpoints: 1140 (menu), 1000 (hero, split sections, page tops, estimate and the close), 900 (approvals), 820 (tables, index, logos), 760 (route cards). The message card lays out its button by its own width. On phones the index shows names only. Below 1000 every picture comes after the text it belongs to. Logical properties throughout, for Arabic and Urdu.

## Elevation & Depth

Paper lies on surfaces. `--lay` (three soft, offset layers in night) is for the tables. The message card has one deep shadow because it is the thing to use on its screen. The menu opens above everything with its own. Nothing else has a shadow.

## Shapes

Tick box 6px, sheets and blanks 8px, cards and notes 14px, message card and menu 20px, picture panes and large panels 16 to 28px, pills for actions. Bubbles have one tight 6px corner on the speaker's side. The bullet is a small diamond.

## Components

### Send button
Green pill, 48px high (58px large, 44px small), glyph and label. Full width inside the message card on phones.

### Top bar and header
Night bar: phone, email, city, the three languages we reply in (never dressed up as a language switch). It scrolls away; the white header stays. Three menus (Company setup, Licences, Services) open under their own button as lists of names with one line each, then Guides, About, Contact, the estimate and WhatsApp. On phones: phone and email on top, menus as accordions, the two actions at the end.

### First screen
Night, the H1 with the words people search for, one paragraph, two buttons. Jeddah fills the other half. On phones the photograph follows the buttons.

### Client strip
One ruled frame: the count on sky, then each logo in its own white cell, in its own colours, at an even optical size (`scale` in `content/clients.ts`). The count is the owner's figure. Only clients the owner has supplied.

### Route cards
Three photographs of Jeddah, one per route, each over its name, who it is for and what gets registered. On phones the photograph stands at the side.

### Index of licences and industries
Two ruled lists under heavy ink rules. Every line leads to its own page: ownership, approvals (with the authority's logo where one is on file), what to have ready, what holds it up, questions, sources and the date they were checked.

### Cost estimate (signature)
On `/cost-estimate`: four questions as chips and a menu, the rest under "Add more detail (optional)". Owners and activity are required, so no empty message is sent. The form writes one WhatsApp message (`lib/estimate.ts`), shown word for word beside it. The setup plan hands its answers over. The team sends the figure; the site never shows one.

### What's included
The comparison table with three cumulative columns, in groups. The column names stay under the site header while the lines pass, conditions show on every screen, and each column ends in a link to the estimate with that package already chosen.

### Message card
On Contact: the first WhatsApp message as a sentence with three blanks (`lib/message.ts`). The business is required; how far along they are is left open until chosen.

### Tools: setup plan and renewal dates (signature)
`components/tools.css`. Questions stand on sky at the left, a white sheet of paper at the right answers them while the visitor types; on a phone the sheet follows the questions and a blue button leads to it. The sheet is never empty: before the first answer it shows the usual case. Boxes the visitor ticks fill with blue. What to do with the sheet (WhatsApp in green, calendar in blue, share, print) stands under the questions on a wide screen and under the sheet on a phone. Print shows the sheet alone. No name, email or phone is asked, and nothing is sent. The rules behind them are in `lib/plan.ts` and `lib/renewals.ts`, with tests in `tests/`.
On Home the plan's four questions are menus in one white card on night.

### Example of a client's page
`components/client-page.css`, with the measures of the real page in the wasl-crm repository. When the real one changes, change this one. The company is the invented one from the booklet and the bar says "Example". On `/client-page` it can be tried: no file is picked, no document is imitated. A small still one stands beside the four steps on Home, on phones too.

### Page top
Night, breadcrumb, H1, lede at the left; the picture at the right in a 6/5 frame (narrower on compact tops), with night below it before the next section starts. Below 1000px the picture follows the text. Photographs carry a caption and credit underneath, linking to `/credits`. A licence page has no picture: a white "At a glance" card with four facts takes its place (`glance` in `content/activities.ts`). Pages with a task (cost estimate, what's included) open plain, so the task starts sooner.

### Official logos
Set by optical height, never recoloured or boxed. Three to a row on phones; the two longest lockups (ZATCA, SAIP) take two places so their lettering stays readable. On Home they appear once, in one band. On white directly; on night inside one white panel. The independence line always accompanies them.

### Lists
Ticked checklist (blue box, hairlines, the authority's logo at the end of its line) for what the firm delivers or confirms, the same list with open boxes for what the client brings or has to do, numbered steps, diamond bullets, ruled link rows.

### Comparison table
Night head, ticks in blue boxes, dashes for steps a route does not have. On phones the route table drops its summaries and all three columns stay in view.

### Guides
No pictures. The top of a guide is night: the question, a two- or three-sentence answer and, beside it, one figure to remember, set large (`.remember`). Below it the text is broken into the smallest form that carries it: `.rows` (name and one or two sentences), `.bands` (two or three coloured panels when a reader is in exactly one of them), numbered steps, box lists, a clause on paper (`.sample`), a table only for real comparisons. A section holds one idea; a paragraph stays under four lines on a phone. Sources are folded in one box with their checked date. The list page is text by topic (`.link-lines`), with jump links and the booklet in the first screen. Reading column with a sticky contents list that marks the current section (CSS `scroll-target-group`). Tables stack into labelled lines on phones.

### Close
On stone: one question and one button beside a photograph of Jeddah in its frame.

### Share cards
One per page (`scripts/og.mjs`): the page's heading on night beside its picture. A guide's card shows its figure to remember on blue, sky or limestone instead of a picture. No authority logos.

## Artwork

**Photographs only.** Pictures of places are real photographs. The rendered doorways, folders, cards, seal and keys, and later the guide covers, were removed in December 2026: beside real photographs they looked artificial. Do not add renderings again.

**The photographs.** Eight real views of Jeddah, cut from three NASA photographs taken from the International Space Station (public domain, credited on `/credits`, no NASA logo and no implied endorsement), for the first screen, the routes, the service pages, About, Contact and the close, given one grade by `scripts/grade-photos.py`: navy shade, limestone light. Photographs of the firm's own people and office replace them as soon as the owner supplies some.

**Client logos.** Cut from the files the owner sent (originals in `assets/clients`), background removed, shapes and colours untouched.

**The booklet.** `Opening a company in Jeddah` is a PDF read on a phone from WhatsApp, so a page is one phone screen (400 by 720 px, `assets/booklet`): 17px text at full width, one subject to a page, a contents page whose lines are links, and a Contents link at the foot of every page. Pages are set by hand on white, sky, stone, blue or night, with the NASA photographs of Jeddah running to the edge. `scripts/pdf.mjs` refuses to print when text leaves its page or its box. The papers in it (an ownership chart, a clause of the articles) are examples of things a client prepares, never imitations of official documents. The owner rejected its predecessor, web guides joined into one PDF, as word salad: do not generate the booklet from the guides again.

## Motion

One idea: messages arrive and boxes tick as they scroll into view (scroll-driven, `animation-timeline: view()`). Elsewhere only small responses: arrows move 5px, a plus turns into a minus, a menu drops 8px. Without support or with reduced motion everything is simply in place.

## Do's and Don'ts

### Do
- Tick a box only for what the firm delivers or confirms; use an open box for what the client still has to bring, and a diamond bullet for rules.
- Use real photographs of Jeddah, in their frame with room around them. If a picture would only decorate, show facts or nothing.
- Keep headings semibold and short enough for three lines on a phone.
- Write in the client's words; put the Arabic term beside official documents.
- Keep the independence line with every group of logos.

### Don't
- Don't draw diagrams, icons-in-circles or illustrations.
- Don't put text, a card or a caption on a photograph.
- Don't let two sections in a row share a colour, or a picture touch the section before it.
- Don't use green for anything but sending.
- Don't open anything on arrival: no pop-ups, no chat bubble that covers the page.
- Don't publish prices, durations, counts, names, addresses or credentials that the owner has not supplied. Office and team stay hidden until `content/company.ts` has them.
