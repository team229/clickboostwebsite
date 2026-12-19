# AGENTS.md — clickboostwebsite

Repo-specific notes for OpenBot/OpenCode agents working on clickboostmedia.com.

## Content and CMS

- Blog posts live in `content/blogs/<slug>.md` (Markdown + YAML front matter) and are managed in Payload CMS at `https://cms.clickboostmedia.com/admin`. They are pulled into this repo by `scripts/sync-payload.mjs` before each build. The loader is `lib/insights.ts`.
- To add or update a blog post from automation, write/update the Markdown file in `content/blogs/` — do **not** add an `insights` array to `lib/content.ts` (it no longer exists there).
- Required front matter: `title`, `date` (`YYYY-MM-DD`). Optional: `category`, `excerpt`, `readTime`, `updated`, `image` (e.g. `/assets/insights/<file>.jpg`), `relatedServices` (service slugs such as `ai-seo`, `ppc`), `draft`.
- Use `##` for section headings in the body. Keep `draft: false` for live posts; `draft: true` hides a post from the build, listings and sitemap.
- Uploaded cover images belong in `public/assets/insights/`; reference them as `/assets/insights/<filename>`.
- Business details, services, pricing, case studies, FAQs, principles and navigation are pulled from Payload into `content/settings.json` and `content/cms-data.json` by `scripts/sync-payload.mjs`; `lib/content.ts` reads those files. Edit content in Payload, not in the generated JSON.
- Services, pricing, plans, case studies, principles and FAQs remain in `lib/content.ts`.

## Build and deploy

- `npm run build` → `out/` (25 static pages). Fix any TypeScript/build error before publishing.
- Hosting is **Bunny CDN only**: storage zone `clickboostmediawebsiteprod`, pull zone `6227519`. The public site is `https://www.clickboostmedia.com/` (Cloudflare DNS/proxy → Bunny; apex 301s to www); it is also reachable at `https://clickboostmediawebsiteprod.b-cdn.net/`. Do not deploy the site to Cloudflare Pages.
- GitHub Actions workflow `.github/workflows/deploy-bunny.yml` builds and deploys to Bunny automatically on every push to `main` (including Payload CMS saves): `npm ci`, `npm run build`, `node scripts/deploy-bunny.mjs` (uploads `out/`, deletes remote orphans, purges the pull zone). Repository secrets: `BUNNY_STORAGE_PASSWORD`, `BUNNY_API_KEY`.
- Manual deploy alternative: `bash /work/scripts/bunny/deploy.sh clickboostwebsite --build --delete --purge` from `/work` (root-only orphan cleanup; prefer the GitHub workflow or `scripts/deploy-bunny.mjs` for full mirroring).
- The CMS is **Payload** in `cms/`, deployed as Cloudflare Worker `clickboost-payload-cms` at `https://cms.clickboostmedia.com/admin` (D1 database `clickboost-cms`). It has detailed page/section controls, user roles, drafts and a media library. Cloudflare is used for the CMS Worker/D1 and DNS/proxy; the public site is served from Bunny.
- `/admin/` must stay out of search indexes (`robots.txt`, meta robots) and must never contain credentials beyond public config.
