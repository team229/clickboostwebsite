# ClickBoost CMS (Payload)

This folder holds the Payload CMS admin/API deployed as a Cloudflare Worker at
https://cms.clickboostmedia.com/admin. It is an independent app; the public
website in the repo root is a static Next.js export served from Bunny CDN.

## Editing content

Open https://cms.clickboostmedia.com/admin and sign in with the admin account
created during setup. Content lives in Cloudflare D1 (`clickboost-cms`), media
uploads are committed to `public/cms-media/` in the website repository, and a
new commit triggers the public site's GitHub Actions deploy to Bunny.

Collections: Blog posts, Services, Case studies, Pricing plans, Comparison
tables, FAQs, Principles (About page), Media, Users. Global: Site settings
(contact details, service areas, main navigation).

## Deploying a CMS change (local)

```bash
cd cms
npm install
export CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=...
npm run build
npx opennextjs-cloudflare build --noMinify
npx opennextjs-cloudflare deploy
```

The `--noMinify` flag is needed on the Free Workers plan: minifying the bundle
with esbuild exhausts memory here. `PAYLOAD_SECRET` and `GITHUB_TOKEN` are
secrets of the Worker `clickboost-payload-cms`; `GITHUB_REPO` and
`GITHUB_BRANCH` are plain vars. The Worker route `cms.clickboostmedia.com/*`
points at it, with a proxied CNAME in Cloudflare DNS.

## Migrations

Schema is in `src/collections` / `src/globals`. When fields change, generate a
migration with `payload migrate:create <name>` and apply it to the remote D1
database with `payload migrate`.
