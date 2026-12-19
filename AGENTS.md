# AGENTS.md — clickboostwebsite

Repo-specific notes for OpenBot/OpenCode agents working on clickboostmedia.com.

## Content and CMS

- Blog posts live in `content/blogs/<slug>.md` (Markdown + YAML front matter) and are managed in Sveltia CMS at `/admin/`. The loader is `lib/insights.ts`; Sveltia config is `public/admin/config.yml`.
- To add or update a blog post from automation, write/update the Markdown file in `content/blogs/` — do **not** add an `insights` array to `lib/content.ts` (it no longer exists there).
- Required front matter: `title`, `date` (`YYYY-MM-DD`). Optional: `category`, `excerpt`, `readTime`, `updated`, `image` (e.g. `/assets/insights/<file>.jpg`), `relatedServices` (service slugs such as `ai-seo`, `ppc`), `draft`.
- Use `##` for section headings in the body. Keep `draft: false` for live posts; `draft: true` hides a post from the build, listings and sitemap.
- Uploaded cover images belong in `public/assets/insights/`; reference them as `/assets/insights/<filename>`.
- Business details (phone, email, address, hours, markets) live in `content/settings.json`, imported as `site` by `lib/content.ts`.
- Services, pricing, plans, case studies, principles and FAQs remain in `lib/content.ts`.

## Build and deploy

- `npm run build` → `out/` (25 static pages). Fix any TypeScript/build error before publishing.
- Cloudflare Pages project `clickboostwebsite-ui` is connected to `main` on `team229/clickboostwebsite` and auto-deploys every push to `main` (build: `npm run build`, output: `out`). Check `https://clickboostwebsite-ui.pages.dev/` after pushing.
- The ClickBoost daily routine also mirrors `out/` to Bunny CDN; keep both in sync when deploying manually.
- `/admin/` must stay out of search indexes (`robots.txt`, `public/_headers`, meta robots) and must never contain credentials beyond public config.
