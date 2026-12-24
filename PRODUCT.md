# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript), exported as a static site. Content lives in typed files under `content/` and is read through `lib/content.ts`, so a headless CMS can replace the files later without touching the design. Chosen because the owner wants room to grow into a CMS ("we build with idea of expansion into cms and stuff").

## Users

- Overseas founders and foreign companies expanding into Saudi Arabia (MISA / general investment route).
- Founder-led startups using the entrepreneur route.
- GCC nationals formalizing a Saudi entity.
- Companies already set up that need ongoing PRO/GRO (government relations) support.

They arrive with a question ("can I own 100% of a Saudi company?", "what do I need?") and want a clear, written path before they spend money. Many read English as a second language; Arabic and Urdu versions come later.

## Product Purpose

Dar El Wasl sets up companies in Saudi Arabia and keeps them compliant afterwards. Every engagement starts with a consultation that produces a written requirements checklist and a clear sequence, then Dar El Wasl executes: documents, submissions, formation and licensing, activation (registrations, portals, address), and optional ongoing PRO/GRO.

Success for the site: a visitor understands which route fits them and sends a WhatsApp message describing their activities and ownership.

## Positioning

Structure and predictability, not speed claims: "A written requirements list before you spend time or money", "Clear next steps, not vague promises". Activation (the step after licensing where most delays happen) is treated as part of the job, not an afterthought.

## Operating Context

Visitors compare setup providers on phones and laptops, often forwarded a link on WhatsApp. Contact happens on WhatsApp. Government touchpoints named in the old copy: MISA, Ministry of Commerce (CR), National Address (SPL), ZATCA, GOSI, Chamber of Commerce, government portals.

## Capabilities and Constraints

- Services in scope: Saudi company setup (foreign investor, entrepreneur, GCC national), activation, PRO/GRO, document attestation and translation, trademark registration guidance, premium/investor residency pathways (where applicable).
- Out of scope for this site: UK company formation (dropped by the owner), feasibility studies (coordinated with a specialist on request).
- Pricing and timelines are scoped case by case after the consultation. Never publish prices or durations. The one stated length is the first call itself ("15 to 30 minute consultation", from the owner's earlier copy); that is a meeting length, not a processing time, and stays unless the owner changes it.
- Required disclaimer: 100% foreign ownership is possible in many activities, but some are restricted or conditional. General information, not legal advice.
- Languages: English at launch; Arabic (RTL) and Urdu planned. Layout must use logical (inline/block) properties.
- Old URLs (`/saudi/...`, `/resources/faqs`, `/about`, `/contact`) must keep working for search engines.

## Brand Commitments

- Name on the site: **Dar El Wasl** (matches darelwasl.com and the SVG logo, which reads "DAR EL WASL — Business Setup & Residency Solutions in Saudi Arabia"). An older raster logo reads "Dar Alwasl — House of Connection", Arabic دار الوصل. Treat all spellings as one organization.
- Logo: rounded-diamond interlocking mark, navy #1F2147. Keep the artwork; do not redraw.
- Voice: calm, specific, documented. No hype, no guarantees.
- Professional (owner, December 2026): the drawn transit-map diagrams read as "baby style" and the site "doesnt look professional yet". Standing preference: the familiar look of an established corporate-services firm, played straight at full craft, at the level of the competitors the owner named (Analytix, Corprights): real logos, tables, numbered steps, photographs, clean rules. No playful or toy-like drawings.
- Stand out (owner, December 2026): "Nothing stands out. Everything is too white dont you think?" Standing preference: colour carries the hierarchy. The logo's navy owns every page top, the PRO/GRO band and the close; blue marks progress and confirmation (step numbers, ticks, links); WhatsApp green marks the send action; white and a cool tint alternate between the navy fields. Never return to an all-white page held together by hairlines. (The exact colours have since been taken from the artwork: see DESIGN.md.)
- Visual level (owner, December 2026): the round after that was "conceptually not that bad but visually 2/10"; the owner asked for "a state of the art website". Standing preference: keep the concept (the first message as a sentence, the written checklist, one adviser, three routes) and give it artwork, scale and finish at the level of the best product sites. See DESIGN.md.
- Level of the competitors (owner, 24 December 2026): "Check corprights, arab dreamz, analytix and ibtdara... We should try to copy that a bit... so we reach their professionalism", then approval of seven changes: a Riyadh photograph with a bolder keyword headline and client logos on the first screen; a top bar with contact details; a page per licence type and industry; a cost estimate that sends the answers to WhatsApp (no prices published); office, team and a table of what is included; a shorter home page; a PDF guide. This replaces the earlier large light headings. Never copied: their words, their pictures, pop-ups, "partner" claims about authorities.
- Personal (owner, December 2026): after the first screen a visitor should believe the service is "simple and personal": one adviser on WhatsApp, no corporate runaround. The owner's own words for what must never happen: the site must not look AI-generated or templated.

## Evidence on Hand

- Contact (confirmed by owner): WhatsApp/phone +966 57 937 3003, admin@darelwasl.com, based in Riyadh, serving all of Saudi Arabia.
- Old site copy (service descriptions, process, FAQ) in `damjanbab/darelwasl` `src/darelwasl/site/templates.clj`.
- Clients (owner, 24 December 2026): "50+ clients", and seven logos to show: Tony & Chelsea, Wemla, Barq Express, Adeera Hospitality, Dawa Health, Tuqa Energy Solutions, SafeLink (`content/clients.ts`). Nothing is said about what was done for each.
- No real testimonials, years in business, awards, team names, office address, CR or licence number are available yet. Do not invent any. `content/company.ts` has empty places for the office and the team; they appear on the site once filled. The owner will supply client reviews later and asked for placeholders meanwhile: `content/testimonials.ts` holds three entries marked `sample: true`, shown only in preview builds under a visible "Sample reviews" note and dropped from production builds by `getTestimonials()`. Replace them with real, consented reviews.
- Old raster images were generic AI renders (skylines, glowing icons); not reused.
- Photography (December 2026): real photographs of Riyadh from Wikimedia Commons under CC0 and CC BY-SA 4.0, credited on the About page (`lib/photos.ts`). Bank signs are retouched out. No text is set on them. Replace or add with the owner's own office and team photos when available.
- Artwork (December 2026): eleven still lifes of the firm's own checklist, folders, cards, seal, keys, booklets and of Najdi doorways, modelled and rendered for this site (`assets/art/scenes`) and labelled as renderings on the About page. They show only the firm's own paper, never an official certificate, seal or emblem.
- The cost estimate (home and /cost-estimate) turns a visitor's answers into a WhatsApp message. The team replies with the figure. Nothing is stored.
- The first-message form (contact) is a sentence with blanks that becomes the visitor's WhatsApp message, word for word. It runs only in the visitor's browser; the site collects nothing and contact stays WhatsApp-first.
- Authority logos (owner, December 2026: "use logos of stuff where you can find. Increases legitimacy"): official logos of the Saudi authorities and platforms Dar El Wasl files with are shown, unaltered, to identify them. Each comes from the authority's own website (Jawazat and Absher Business from Muqeem, the Passports directorate's own residency platform), recorded with its source in `lib/logos.ts` and credited on the About page. Every place they appear carries the independence line: Dar El Wasl is an independent consultancy, not affiliated with or endorsed by these bodies. Never call an authority a partner, never imply approval or official status. Ministry of Commerce and GOSI have no logo yet (their sites could not be reached cleanly); they stay named in text until an official file is supplied. Open owner decision before the live domain: the MISA, Jawazat and SAIP marks contain the Saudi state emblem, whose use is regulated in the Kingdom; the owner confirms them or they are replaced by their names in text.

## Product Principles

1. Show the path, don't claim it is easy.
2. Written before paid: requirements and scope come first.
3. Activation counts: the job ends when the company can operate.
4. Honest limits: case by case, general information, no invented numbers.

## Accessibility & Inclusion

WCAG 2.2 AA. Plain English for second-language readers. Works on low-end phones. RTL-ready.
