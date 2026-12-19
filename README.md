# clickboostmedia.com

Marketing site for ClickBoost Media. Next.js 15 App Router, statically exported and served from Bunny CDN storage. Sveltia CMS runs at `/admin/`; Cloudflare Workers is used only for the GitHub OAuth authenticator.

## Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router, `output: "export"`) |
| Language | TypeScript + React 19 |
| Styling | One global stylesheet (`app/globals.css`), design tokens in `:root` |
| Fonts | DM Sans + Manrope via `next/font/google` (self-hosted at build) |
| Output | Static HTML in `out/` — no server runtime |
| CMS | Sveltia CMS at `/admin/` (GitHub backend, Markdown in `content/blogs/`) |
| Hosting | Bunny CDN storage zone `clickboostmediawebsiteprod` (pull zone 6227519), behind Cloudflare DNS/proxy for `www.clickboostmedia.com` |
| Auth | Sveltia CMS Additions on Cloudflare Workers (`clickboost-cms-additions.team-e26.workers.dev`) — username/password accounts with roles |

## Structure

```
app/
  layout.tsx            chrome, fonts, metadata defaults, GA/Ads tags
  template.tsx          per-navigation page fade
  page.tsx              homepage
  globals.css           all styling
  services/page.tsx     services index
  <service>/page.tsx    one thin page per service (kept at the existing URLs)
  pricing/  case-studies/  about/  contact/
  blogs/  blogs/[slug]/  privacy/  terms/
  sitemap.ts  robots.ts  not-found.tsx
  admin/ (served from public/admin)   → Sveltia CMS UI + config.yml
content/
  blogs/*.md            blog posts (Markdown + YAML front matter)
  settings.json         business name, phone, email, address, hours, service areas
components/
  Header.tsx            sticky nav + mobile menu + shared Arrow
  Chrome.tsx            footer + CTA band
  ServicePage.tsx       the shared service-detail template
  Art.tsx               image with fallback
  Reveal.tsx            scroll reveal (IntersectionObserver)
  CountUp.tsx           animated stat numbers
  LeadForm.tsx          contact form (posts to the existing form endpoint)
  JsonLd.tsx            schema renderer
lib/
  content.ts            site copy, services, plans, case studies, FAQs (imports settings.json)
  insights.ts           build-time loader for content/blogs/*.md (Markdown → HTML)
  seo.ts                metadata factory + JSON-LD builders
  images.ts             artwork map and alt text
public/                 assets, favicon, og-image
```

## Editing content

### Through the CMS (no code)

Open https://www.clickboostmedia.com/admin/ and sign in with the username and
password given to you by a CMS admin. Admins add users and choose a role
(admin, editor or viewer) on the **Administration** page inside the CMS.
Accounts are managed by Sveltia CMS Additions on Cloudflare Workers, so editors
do not need a GitHub account.

- **Blog posts** are Markdown files in `content/blogs/<slug>.md`. Create, edit,
  upload a cover image, set related services, or mark a post as a draft. Saving
  commits to `main`; the GitHub Actions deploy workflow rebuilds and publishes
  `out/` to Bunny CDN automatically (about 1–2 minutes). Drafts stay in the repo
  but are excluded from the build, sitemap and listings.
- **Site settings** edits `content/settings.json` (brand name, phone, email,
  address, opening hours, service areas) used across the header, footer,
  contact page and structured data.

Front matter for a blog post:

```yaml
title: ...            # required
category: ...         # shown on cards and in the article sidebar
excerpt: ...          # card summary, standfirst and meta description
readTime: 6 min read
date: 2026-12-19      # YYYY-MM-DD, required
updated: 2026-12-19   # optional
image: /assets/insights/example.jpg   # optional; built-in artwork is used when empty
relatedServices: [ai-seo, ppc]        # optional service slugs
draft: false
```

The body uses Markdown with `##` for section headings. Add new posts as files in
`content/blogs/` — never append them to `lib/content.ts`.

### Other copy

Services, pricing plans, the comparison matrix, case studies, principles and
FAQs still live in `lib/content.ts`. Change the data, not the JSX. Service pages
render from `components/ServicePage.tsx`, so one copy pattern serves all seven.

Adding a service still works as before (see below); to link blog posts to it,
add the new slug to the `relatedServices` options in `public/admin/config.yml`.

Adding a service:

1. Add an entry to `services` in `lib/content.ts` (`slug`, `title`, `tags`, …).
2. Create `app/<slug>/page.tsx` — copy an existing one and change the slug.
   (Keeping explicit folders is what preserves the existing clean URLs.)
3. Add artwork to `public/assets/services/`.
4. It appears automatically in the nav, footer, services index, sitemap and
   the contact form's service dropdown.

## Build, preview, deploy

```bash
npm install
npm run build          # -> out/
npx serve out          # or: python3 -m http.server 48173 -d out
```

Preview is served through the `web` Cloudflare tunnel at
`https://web.clickboostmedia.com` (127.0.0.1:48173).

**Bunny CDN (primary):** `.github/workflows/deploy-bunny.yml` runs on every
push to `main` — including a Sveltia CMS save: `npm ci`, `npm run build`, then
`scripts/deploy-bunny.mjs` uploads `out/` to storage zone
`clickboostmediawebsiteprod`, deletes remote files that no longer exist locally,
and purges pull zone `6227519`. Repository secrets `BUNNY_STORAGE_PASSWORD` and
`BUNNY_API_KEY` hold the credentials; the zone name, endpoint and pull zone id
are plain values in the workflow.

Manual deploy (same steps as CI):

```bash
npm run build
BUNNY_STORAGE_ZONE=clickboostmediawebsiteprod \
BUNNY_PULL_ZONE_ID=6227519 \
BUNNY_STORAGE_PASSWORD=... BUNNY_API_KEY=... \
node scripts/deploy-bunny.mjs
```

The shared Bunny script also still works when run from the `/work` root (it
reads `.repos.json`, where `deploy.localDir` is `out` for this site):

```bash
bash /work/scripts/bunny/deploy.sh clickboostwebsite --build --delete --purge
```

`--delete` mirrors the zone, so removed pages actually disappear from the CDN.
`.repos.json` is gitignored and holds the zone credentials reference.

## SEO implementation

- One `<h1>` per page, no skipped heading levels.
- Per-page `title`, `description`, canonical and Open Graph/Twitter metadata via `lib/seo.ts`.
- JSON-LD per page: `ProfessionalService`, `WebSite`, `WebPage`, `BreadcrumbList`,
  plus `Service` + `FAQPage` on service pages, `Article` on posts, `CollectionPage`
  on case studies. FAQ schema is only emitted where the FAQ is visible.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt`.
- All URLs from the previous site are preserved (`/ai-seo/`, `/ppc/`, `/pricing/`, …).
- Images use explicit aspect ratios (no layout shift) and descriptive alt text.
- Hero art ships as a 30 KB WebP rather than the original 830 KB PNG.

## Gotchas

- `next/font/google` downloads fonts at build time, so builds need network access.
- `output: "export"` means no server features. `useSearchParams` is avoided —
  `LeadForm` reads the query string on the client instead.
- `trailingSlash: true` keeps `/page/` style URLs, matching the old site.
- The contact form posts JSON as `text/plain` to the bythub endpoint to avoid a
  CORS preflight. Keep the honeypot field `_hp`.

## Sveltia CMS notes

- `public/admin/index.html` loads a pinned Sveltia CMS build from UNPKG with a
  subresource-integrity hash. To upgrade, update the version and `integrity`
  together, then open `/admin/` and confirm the sign-in screen loads with no
  configuration warnings.
- `public/admin/config.yml` defines the collections. `robots.txt` disallows
  `/admin/` and the admin page carries `<meta name="robots" content="noindex">`.
  Sveltia is served from the same Bunny zone as the site at
  `https://www.clickboostmedia.com/admin/`. Cloudflare response-header rules on
  the zone add `X-Robots-Tag: noindex` / `X-Frame-Options: DENY` to `/admin/*`,
  send `Cache-Control: no-cache` for admin files, and revalidate HTML,
  `sitemap.xml` and `robots.txt` at the browser so CMS changes appear without a
  hard refresh. Hashed `_next` assets and images keep Bunny's long cache.
- Sign-in uses **Sveltia CMS Additions** (`auth_type: additions`), deployed as
  the Cloudflare Worker `clickboost-cms-additions`
  (`https://clickboost-cms-additions.team-e26.workers.dev`, Cloudflare account
  `e26d9a57cdd2fe5cf204b3304b0656d3`, source template from
  https://github.com/sveltia/sveltia-cms-additions). The Worker holds the
  `ADMIN_SECRET` secret (also saved in the OpenBot Vault as
  `SVELTIA_ADDITIONS_ADMIN_SECRET`) and its own Durable Object for users,
  sessions, entry locks and comments. The first-run wizard creates the service's
  own GitHub App and the first admin account; the GitHub App must be installed on
  `team229/clickboostwebsite`. Add or disable editors on the CMS Administration
  page. The earlier `sveltia-cms-auth` Worker / `ClickBoost CMS Auth` GitHub App
  is no longer used by the CMS and can be removed once the new sign-in is
  confirmed.
- Drafts are filtered at build time in `lib/insights.ts` and never appear in
  `out/`, the sitemap or listings until `draft: false`.
