# Wasl Arabia (waslarabia.com)

The Wasl Arabia website: business setup in Jeddah, Saudi Arabia, with one adviser on WhatsApp.

- **Stack:** Next.js (App Router, TypeScript), exported as a static site to `out/`. No server is needed to host it.
- **Content:** typed files in `content/`, read only through `lib/content.ts`.
- **Design rules:** `DESIGN.md` (tokens and components), `PRODUCT.md` (product facts), `.impeccable/surfaces/` (the direction for the home page and the guides).

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # writes the static site to out/
npm test               # the rules of the setup plan and the renewal dates
node scripts/serve.mjs out 4321   # serve out/ locally, with clean URLs
```

## Edit content

| What | File |
|---|---|
| Phone, WhatsApp, email, city, disclaimer, navigation | `content/site.ts` |
| Client count and client logos | `content/clients.ts` (files in `public/clients`) |
| Office address, map link, hours and the team (hidden while empty) | `content/company.ts` (photos in `public/team`) |
| Licence and industry pages | `content/activities.ts` |
| What each service includes, and what others charge | `content/included.ts` |
| Questions in the cost estimate | `lib/estimate.ts` |
| Setup plan: owners, countries (apostille or embassy), sources | `content/plan.ts`; the steps and papers are worked out in `lib/plan.ts` |
| Renewal dates: which date follows from which | `lib/renewals.ts`, in step with the guide "Renewal calendar" |
| The example of a client's page | `components/ClientPage.tsx` and `ClientPageDemo.tsx` |
| The three routes: steps with the Arabic terms, conditions, questions | `content/routes.ts` |
| Service pages: activation, PRO/GRO, attestation, trademarks, residency | `content/service-pages.ts` |
| How an engagement runs, and what to send us | `content/services.ts` |
| FAQ | `content/faqs.ts` |
| Client reviews, in the clients’ own words (home and About) | `content/testimonials.ts` |

After editing content, change `CONTENT_UPDATED` in `lib/content.ts` so the sitemap shows the new date.

## Put it live

```sh
bash scripts/publish.sh
```

This builds and checks the pages and pushes them to the branch `live`. The server (the same one that runs the team's
program, `projecthuda/wasl-crm`) looks at that branch every five minutes and shows them at https://waslarabia.com. HTTPS,
caching, security headers and the redirects of old addresses (`/uk`, `/ar`, `/terms`, old guide names) are in
`server/caddy/Caddyfile` there. After a release run `node scripts/indexnow.mjs`.

The domain waslarabia.com is at Porkbun: four **A** records (nothing in front, `www`, `team`, `clients`) to the server, and
the records of Porkbun's email. The old domain darelwasl.com still carries admin@darelwasl.com. When it is pointed at the
server as well, change only its web records and keep these, or email and Search Console stop working:

- the five Google `MX` records (`aspmx.l.google.com` and `alt1` to `alt4`)
- the two `google-site-verification` `TXT` records
- the `SPF` `TXT` record, which should also name Google (`include:_spf.google.com`), plus DKIM and DMARC records, so mail from the domain is not marked as spam

Still to do by hand, once:

1. Add the site to Google Search Console and Bing Webmaster Tools and submit `https://waslarabia.com/sitemap.xml`.
2. Check the structured data with Google's Rich Results Test.
3. Set up or claim the Google Business Profile with the same name, phone and city as `content/site.ts`.

## Preview on GitHub Pages

`scripts/deploy-pages.sh <repo-name>` builds a preview under `/<repo-name>/` and force-pushes it to the
`gh-pages` branch. In the repository settings, Pages serves `gh-pages` from `/ (root)`.

The preview build (`BASE_PATH=/<repo-name> PREVIEW=1`) differs from production in three ways only:
every link and asset is prefixed with the base path, URLs end in a slash (GitHub Pages needs folder
URLs), and it is `noindex` with a `Disallow: /` robots.txt so it never competes with waslarabia.com.
A plain `npm run build` is the production build for the domain root.

## SEO built in

- A unique title, description and self-referencing canonical on every page, plus an Open Graph and Twitter card per page (`public/og/`).
- `sitemap.xml` and `robots.txt` are generated at build time. robots.txt allows all crawlers, including AI assistants.
- JSON-LD structured data: Organization + ProfessionalService (name, phone, email, city, languages), WebSite, a Service for each route and service page, BreadcrumbList, and FAQPage. FAQPage is only on pages that show those questions.
- `public/llms.txt`: a plain summary for AI assistants.
- Answer-first copy and a route comparison table, so search engines and AI assistants can quote them as written.
- Old URLs are kept (`/saudi/...`, `/resources/faqs`, `/about`, `/contact`).
- Licence and industry pages (`/saudi/licences/...`, content in `content/activities.ts`): one per activity, each with its own rules, approvals, questions, sources and checked date.
- Guides (`/guides/...`, texts in `content/guides-setup.ts`, `guides-running.ts` and `guides-situation.ts`, sources in `content/guide-sources.ts`, groups and order in `guides.ts`): one search question each, answered in the first screen, with one figure to remember, the official sources folded at the end with the date they were checked, Article + BreadcrumbList + FAQPage JSON-LD, and links between the guides and the route pages. Update `reviewed` whenever a guide is re-checked against its sources; the sitemap uses it as `lastmod`.
- `node scripts/indexnow.mjs` tells Bing and the other IndexNow engines about every page. Run it after a release on the live domain only, never for the preview. Google reads the sitemap instead.
- `/resources/blog` and `/resources/saudi-business-setup-guide` redirect to the guides (on the server).

## Moving to a CMS later

Every page reads content through the async functions in `lib/content.ts`. To use Sanity, Payload, Strapi or similar, reimplement those functions to fetch from the CMS and keep the types in `content/types.ts`. Pages and components do not change.

## Adding Arabic and Urdu

The layout uses logical CSS properties (`margin-inline`, `inset-inline-start`), and the Arabic Readex Pro font is already in `public/fonts/`. To add a language:

1. Add locale-specific content files.
2. Add an `app/[locale]` segment that sets `<html lang dir>`.
3. Add `hreflang` alternates in `lib/seo.ts`.
4. Remove the temporary `/ar` and `/ur` redirects from the server's `Caddyfile`.

## Pictures

Masters live in `assets/photos` (eight views of Jeddah, cut from three NASA photographs in the public domain, credited on `/credits`) and `assets/art` (one picture: three pages of the booklet, made by `scripts/pdf.mjs`). `lib/photos.ts` lists them with their alt text.

```bash
node scripts/images.mjs [name ...]     # cuts the responsive AVIF and WebP sizes in public/img
npx next build && node scripts/og.mjs  # draws one share card per page into public/og, then build again
```

Run the second line after changing a page's heading or picture, or adding a page.

To add a client logo: save it with a transparent background, about 520px wide, in `public/clients`, and add a line to `content/clients.ts`. Keep its shapes and colours as the client uses them.

## The booklet (PDF)

`Opening a company in Jeddah` is written and laid out for its own format: words in `assets/booklet/pages.mjs`, layout in `assets/booklet/booklet.css`. It follows one invented company and does not repeat the web guides, but its rules and figures come from them, so change both together.

```bash
node scripts/pdf.mjs             # prints public/downloads/opening-a-company-in-jeddah.pdf; stops if a page runs over
node scripts/images.mjs booklet  # its picture on the site
```
