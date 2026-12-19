#!/usr/bin/env node
/**
 * Pull published content from the Payload CMS and write it into the static
 * site's content files:
 *   - content/cms-data.json   (services, case studies, pricing, FAQs, principles, nav)
 *   - content/settings.json   (business details)
 *   - content/blogs/*.md      (published blog posts)
 *
 * Runs before `next build` in CI (see .github/workflows/deploy-bunny.yml) and
 * can be run locally with: CMS_API_URL=https://cms.clickboostmedia.com node scripts/sync-payload.mjs
 * Set CMS_ALLOW_STALE=1 to keep the committed snapshot when the CMS is unreachable.
 */
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const CMS = (process.env.CMS_API_URL || 'https://cms.clickboostmedia.com').replace(/\/$/, '')
const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, 'content')
const BLOGS_DIR = path.join(CONTENT_DIR, 'blogs')
const DATA_FILE = path.join(CONTENT_DIR, 'cms-data.json')
const ALLOW_STALE = process.env.CMS_ALLOW_STALE === '1'

async function get(pathname) {
  let lastError
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await fetch(CMS + pathname, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(30000) })
      if (!res.ok) throw new Error(`${pathname} -> HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`)
      return await res.json()
    } catch (error) {
      lastError = error
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 800 * attempt))
    }
  }
  throw lastError
}

const docs = (res) => (Array.isArray(res?.docs) ? res.docs : [])
const dateOnly = (value) => (value ? String(value).slice(0, 10) : undefined)

async function main() {
  let settings, services, caseStudies, plans, comparisons, faqs, principles, posts
  try {
    ;[settings, services, caseStudies, plans, comparisons, faqs, principles, posts] = await Promise.all([
      get('/api/globals/site-settings?depth=0'),
      get('/api/services?limit=100&depth=0&sort=order'),
      get('/api/case-studies?limit=100&depth=0&sort=order'),
      get('/api/pricing-plans?limit=100&depth=0&sort=order'),
      get('/api/comparisons?limit=100&depth=0&sort=order'),
      get('/api/faqs?limit=200&depth=0&sort=order'),
      get('/api/principles?limit=100&depth=0&sort=order'),
      get('/api/posts?limit=200&depth=1&sort=-date&where[_status][equals]=published'),
    ])
  } catch (error) {
    if (ALLOW_STALE && fs.existsSync(DATA_FILE)) {
      console.warn(`CMS unavailable (${error.message}); keeping committed content snapshot.`)
      return
    }
    throw error
  }

  const site = {
    name: settings.name,
    legalName: settings.legalName,
    url: settings.url,
    phone: settings.phone,
    phoneHref: settings.phoneHref,
    email: settings.email,
    address: settings.address,
    hours: settings.hours,
    markets: (settings.markets || []).map((m) => m.name).filter(Boolean),
  }

  const data = {
    nav: (settings.navigation || []).map(({ label, href }) => ({ label, href })),
    services: docs(services).map((s) => {
      const out = {
        slug: s.slug,
        title: s.title,
        navLabel: s.navLabel,
        tags: s.tags,
        tagline: s.tagline,
        intro: s.intro,
        items: (s.items || []).map((i) => i.text),
        image: s.image,
        alt: s.alt,
        metaTitle: s.metaTitle,
        metaDescription: s.metaDescription,
      }
      if (s.position) out.position = s.position
      if (s.sections?.length) {
        out.sections = s.sections.map((sec) => {
          const o = { eyebrow: sec.eyebrow, title: sec.title }
          if (sec.body) o.body = sec.body
          if (sec.bullets?.length) o.bullets = sec.bullets.map((b) => b.text)
          return o
        })
      }
      if (s.compare?.title) {
        out.compare = {
          title: s.compare.title,
          ...(s.compare.lead ? { lead: s.compare.lead } : {}),
          head: (s.compare.head || []).map((h) => h.text),
          rows: (s.compare.rows || []).map((r) => (r.cells || []).map((c) => c.text)),
        }
      }
      if (s.steps?.length) out.steps = s.steps.map((st) => ({ title: st.title, body: st.body }))
      if (s.faqs?.length) out.faqs = s.faqs.map((f) => ({ q: f.q, a: f.a }))
      return out
    }),
    caseStudies: docs(caseStudies).map((c) => ({
      name: c.name,
      industry: c.industry,
      services: c.services,
      metrics: (c.metrics || []).map((m) => [m.label, m.value]),
    })),
    plans: docs(plans).map((p) => ({
      name: p.name,
      was: p.was,
      price: p.price,
      ...(p.featured ? { featured: true } : {}),
      features: (p.features || []).map((f) => [f.label, f.value]),
    })),
    comparisons: docs(comparisons).map((c) => ({
      title: c.title,
      columns: (c.columns || []).map((col) => col.text),
      rows: (c.rows || []).map((r) => [r.feature, r.basic, r.silver, r.gold, r.premium]),
    })),
    pricingFaqs: docs(faqs).filter((f) => f.group === 'pricing').map((f) => ({ q: f.question, a: f.answer })),
    homeFaqs: docs(faqs).filter((f) => f.group === 'home').map((f) => ({ q: f.question, a: f.answer })),
    principles: docs(principles).map((p) => [p.title, p.description]),
  }

  fs.mkdirSync(BLOGS_DIR, { recursive: true })
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n')
  fs.writeFileSync(path.join(CONTENT_DIR, 'settings.json'), JSON.stringify(site, null, 2) + '\n')

  for (const old of fs.readdirSync(BLOGS_DIR)) {
    if (old.endsWith('.md')) fs.unlinkSync(path.join(BLOGS_DIR, old))
  }

  const published = docs(posts).filter((p) => p._status !== 'draft')
  for (const post of published) {
    const front = {
      title: post.title,
      category: post.category || 'Strategy & Measurement',
      excerpt: post.excerpt,
      readTime: post.readTime || '5 min read',
      date: dateOnly(post.date),
      updated: dateOnly(post.updated || post.date),
      image: post.cover?.url || '',
      relatedServices: post.relatedServices || [],
      draft: false,
    }
    fs.writeFileSync(path.join(BLOGS_DIR, `${post.slug}.md`), matter.stringify((post.body || '').trim() + '\n', front))
  }

  console.log(
    `Synced from ${CMS}: ${data.services.length} services, ${data.caseStudies.length} case studies, ${data.plans.length} plans, ` +
      `${data.comparisons.length} comparisons, ${data.pricingFaqs.length + data.homeFaqs.length} FAQs, ${data.principles.length} principles, ` +
      `${published.length} posts.`,
  )
}

main().catch((error) => {
  console.error('Payload sync failed:', error.message)
  process.exit(1)
})
