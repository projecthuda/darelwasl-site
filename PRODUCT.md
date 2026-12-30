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

Wasl Arabia sets up companies in Saudi Arabia and keeps them compliant afterwards. Every engagement starts with a consultation that produces a written requirements checklist and a clear sequence, then Wasl Arabia executes: documents, submissions, formation and licensing, activation (registrations, portals, address), and optional ongoing PRO/GRO.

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

- Name: **Wasl Arabia** (owner, 24 December 2026: "Change our name to wasl arabia though. Keep the logo"). It replaces "Dar El Wasl" everywhere, including the printed guides. The site is on waslarabia.com (owner, 29 December 2026). admin@darelwasl.com stays until the new mailbox works, and the old name is kept only as `alternateNames` for search engines. The Arabic form of the new name has not been given: never invent one.
- Logo: rounded-diamond interlocking mark, navy #1F2147. Keep the artwork; do not redraw. The full logo file with the old lettering is in `assets/brand` and is not published.
- Voice: calm, specific, documented. No hype, no guarantees.
- Professional (owner, December 2026): the drawn transit-map diagrams read as "baby style" and the site "doesnt look professional yet". Standing preference: the familiar look of an established corporate-services firm, played straight at full craft, at the level of the competitors the owner named (Analytix, Corprights): real logos, tables, numbered steps, photographs, clean rules. No playful or toy-like drawings.
- Stand out (owner, December 2026): "Nothing stands out. Everything is too white dont you think?" Standing preference: colour carries the hierarchy. The logo's navy owns every page top, the PRO/GRO band and the close; blue marks progress and confirmation (step numbers, ticks, links); WhatsApp green marks the send action; white and a cool tint alternate between the navy fields. Never return to an all-white page held together by hairlines. (The exact colours have since been taken from the artwork: see DESIGN.md.)
- Visual level (owner, December 2026): the round after that was "conceptually not that bad but visually 2/10"; the owner asked for "a state of the art website". Standing preference: keep the concept (the first message as a sentence, the written checklist, one adviser, three routes) and give it artwork, scale and finish at the level of the best product sites. See DESIGN.md.
- Level of the competitors (owner, 24 December 2026): "Check corprights, arab dreamz, analytix and ibtdara... We should try to copy that a bit... so we reach their professionalism", then approval of seven changes: a city photograph with a bolder keyword headline and client logos on the first screen; a top bar with contact details; a page per licence type and industry; a cost estimate that sends the answers to WhatsApp (no prices published); office, team and a table of what is included; a shorter home page; a PDF guide. This replaces the earlier large light headings. Never copied: their words, their pictures, pop-ups, "partner" claims about authorities.
- Personal (owner, December 2026): after the first screen a visitor should believe the service is "simple and personal": one adviser on WhatsApp, no corporate runaround. The owner's own words for what must never happen: the site must not look AI-generated or templated.

## Evidence on Hand

- Contact (confirmed by owner): WhatsApp/phone +966 57 937 3003, admin@darelwasl.com, office and clients in Jeddah, and only there (owner, 24 December 2026: "We only serve in jeddah"). Service pages say Jeddah; guides explain rules that hold for the whole Kingdom.
- Old site copy (service descriptions, process, FAQ) in `damjanbab/darelwasl` `src/darelwasl/site/templates.clj`.
- Plain texts (owner's boss, December 2026: the first PDF was "obviously ai word salad"): guides and pages say one thing per paragraph in everyday words, with an example where it helps. When a text is shortened, conditions, exceptions and "ask first" remarks stay.
- Clients (owner, 24 December 2026): "50+ clients", and seven logos to show: Tony & Chelsea, Wemla, Barq Express, Adeera Hospitality, Dawa Health, Tuqa Energy Solutions, SafeLink (`content/clients.ts`). Nothing is said about what was done for each.
- Client reviews (owner, 24 December 2026): Michael Turner (United Kingdom), Daniel Cooper (United States), Fredd Kohl (Germany), Ahmed Sheikh (Pakistan and UAE), in `content/testimonials.ts`, shown on home and About. The words stay as the client wrote them, including the earlier name Dar el Wasl. Photographs are to come from the owner; never use a stock portrait. No Review or rating markup: Google does not accept it for a firm’s own reviews on its own site.
- No years in business, awards, team names, office address, CR or licence number are available yet. Do not invent any. `content/company.ts` has empty places for the office and the team; they appear on the site once filled.
- Old raster images were generic AI renders (skylines, glowing icons); not reused.
- Photography (December 2026): three NASA photographs of Jeddah from the International Space Station, in the public domain, cut into eight pictures and credited on `/credits` (`lib/photos.ts`). NASA does not endorse the site, and the credits say so. Never show a picture of another city as Jeddah. No text is set on them. Replace or add with the owner's own office and team photos when available.
- Artwork (December 2026): none is rendered or generated. The only picture that is not a photograph shows three pages of the booklet. The earlier renderings, guide covers included, were removed because they looked artificial beside real photographs. Never an official certificate, seal or emblem.
- Simplified (owner, 30 December 2026): most visitors use a phone and rarely a computer, so the site has to be simple. The owner agreed to remove four of the five tools: the renewal dates, the client page to try, the cost form and the first-message form on Contact. Their code is in the history before that day; `/renewal-dates` and `/client-page` lead to the renewal guide and to About. New pages follow the same line: one thing at a time, WhatsApp or a call instead of a form, everyday words.
- Papers you need (/setup-plan, the address it always had) is the one tool left: up to three questions, one at a time, then the list of papers. It works in the browser: nothing is asked, sent or stored.
- What it costs (/cost-estimate) explains what decides the price. "Ask for the price" opens WhatsApp; the team replies with the figure.
- Authority logos (owner, December 2026: "use logos of stuff where you can find. Increases legitimacy"): official logos of the Saudi authorities and platforms Wasl Arabia files with are shown, unaltered, to identify them. Each comes from the authority's own website (Jawazat and Absher Business from Muqeem, the Passports directorate's own residency platform), recorded with its source in `lib/logos.ts` and credited on `/credits`. Every place they appear carries the independence line: Wasl Arabia is an independent consultancy, not affiliated with or endorsed by these bodies. Never call an authority a partner, never imply approval or official status. Ministry of Commerce and GOSI have no logo yet (their sites could not be reached cleanly); they stay named in text until an official file is supplied. MISA, Jawazat and SAIP are named in text only since the launch (29 December 2026): their logos contain the Saudi state emblem, whose use is regulated in the Kingdom, and the owner has not confirmed them.

## Product Principles

1. Show the path, don't claim it is easy.
2. Written before paid: requirements and scope come first.
3. Activation counts: the job ends when the company can operate.
4. Honest limits: case by case, general information, no invented numbers.

## Accessibility & Inclusion

WCAG 2.2 AA. Plain English for second-language readers. Works on low-end phones. RTL-ready.
