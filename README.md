# darelwasl.com

The Dar El Wasl website: business setup in Saudi Arabia, with one adviser on WhatsApp.

- **Stack:** Next.js (App Router, TypeScript), exported as a static site to `out/`. No server is needed to host it.
- **Content:** typed files in `content/`, read only through `lib/content.ts`.
- **Design rules:** `DESIGN.md` (tokens and components), `PRODUCT.md` (product facts), `.impeccable/surfaces/` (the direction for the home page and the guides).

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # writes the static site to out/
node scripts/serve.mjs out 4321   # serve out/ locally, with clean URLs
```

## Edit content

| What | File |
|---|---|
| Phone, WhatsApp, email, city, disclaimer, navigation | `content/site.ts` |
| The three routes and their steps, with the Arabic terms | `content/routes.ts` |
| Activation, PRO/GRO, extra services, promises | `content/services.ts` |
| FAQ | `content/faqs.ts` |
| Client testimonials (hidden until the list has real quotes) | `content/testimonials.ts` |

After editing content, change `CONTENT_UPDATED` in `lib/content.ts` so the sitemap shows the new date.

## Deploy

Any static host works. On **Cloudflare Pages** or **Netlify**: build command `npm run build`, output directory `out`. Both read `public/_redirects`, which sends the old `/uk`, `/ar`, `/ur`, `/terms` and guide URLs to the right new pages.

After the first deploy:

1. Add the site to Google Search Console and Bing Webmaster Tools, and submit `https://darelwasl.com/sitemap.xml`.
2. Check the structured data with Google's Rich Results Test.
3. Set up or claim the Google Business Profile with the same name, phone and city as `content/site.ts`.

## Preview on GitHub Pages

`scripts/deploy-pages.sh <repo-name>` builds a preview under `/<repo-name>/` and force-pushes it to the
`gh-pages` branch. In the repository settings, Pages serves `gh-pages` from `/ (root)`.

The preview build (`BASE_PATH=/<repo-name> PREVIEW=1`) differs from production in three ways only:
every link and asset is prefixed with the base path, URLs end in a slash (GitHub Pages needs folder
URLs), and it is `noindex` with a `Disallow: /` robots.txt so it never competes with darelwasl.com.
A plain `npm run build` is the production build for the domain root.

## SEO built in

- A unique title, description and self-referencing canonical on every page, plus an Open Graph and Twitter card per page (`public/og/`).
- `sitemap.xml` and `robots.txt` are generated at build time. robots.txt allows all crawlers, including AI assistants.
- JSON-LD structured data: Organization + ProfessionalService (name, phone, email, city, languages), WebSite, a Service for each route and service page, BreadcrumbList, and FAQPage. FAQPage is only on pages that show those questions.
- `public/llms.txt`: a plain summary for AI assistants.
- Answer-first copy and a route comparison table, so search engines and AI assistants can quote them as written.
- Old URLs are kept (`/saudi/...`, `/resources/faqs`, `/about`, `/contact`).
- Guides (`/guides/...`, content in `content/guides.ts`): one search question each, answered in the first screen, with a visible reviewed date, official sources, Article + BreadcrumbList + FAQPage JSON-LD, and links between the guides and the route pages. Update `reviewed` whenever a guide is re-checked against its sources; the sitemap uses it as `lastmod`.
- `/resources/blog` and `/resources/saudi-business-setup-guide` redirect to the guides (`public/_redirects`).

## Moving to a CMS later

Every page reads content through the async functions in `lib/content.ts`. To use Sanity, Payload, Strapi or similar, reimplement those functions to fetch from the CMS and keep the types in `content/types.ts`. Pages and components do not change.

## Adding Arabic and Urdu

The layout uses logical CSS properties (`margin-inline`, `inset-inline-start`), and the Arabic Readex Pro font is already in `public/fonts/`. To add a language:

1. Add locale-specific content files.
2. Add an `app/[locale]` segment that sets `<html lang dir>`.
3. Add `hreflang` alternates in `lib/seo.ts`.
4. Remove the temporary `/ar` and `/ur` redirects from `public/_redirects`.

## Pictures

Masters live in `assets/photos` (three real views of Riyadh, credited on the About page) and `assets/art` (the still lifes, modelled and rendered for this site; sources and instructions in `assets/art/scenes`). `lib/photos.ts` lists them with their alt text.

```bash
node scripts/images.mjs [name ...]     # cuts the responsive AVIF and WebP sizes in public/img
npx next build && node scripts/og.mjs  # draws one share card per page into public/og, then build again
```

Run the second line after changing a page's heading or picture, or adding a page.
