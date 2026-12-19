import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Blog posts are Markdown files in `content/blogs/`, managed through Sveltia CMS
 * at `/admin/`. This module reads them at build time (the site is statically
 * exported), so editing a post in the CMS and committing it is all it takes to
 * publish. Do not import this file from a client component.
 */

export type Insight = {
  /** Filename without `.md`; also the URL segment under `/blogs/`. */
  slug: string;
  title: string;
  /** Displayed as the article's category. */
  cat: string;
  /** Short summary used for meta description, cards and the standfirst. */
  lead: string;
  /** Human-readable reading time, e.g. "6 min read". */
  read: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  updated?: string;
  /** Optional image path or URL. Falls back to the artwork map in lib/images.ts. */
  image?: string;
  /** Service slugs this article should link to (e.g. "ai-seo"). */
  relatedServices: string[];
  /** Article body rendered to HTML at build time. */
  html: string;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blogs");

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

function asStringList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => asString(v)).filter(Boolean);
  if (typeof value === "string") return value.split(",").map((v) => v.trim()).filter(Boolean);
  return [];
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  const text = asString(value);
  const match = text.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : "";
}

function loadInsights(): Insight[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const posts: Insight[] = [];

  for (const file of fs.readdirSync(BLOG_DIR)) {
    if (!file.endsWith(".md") || file.startsWith("_") || file.startsWith(".")) continue;

    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data, content } = matter(raw);

    // Drafts stay in the repository for the CMS but never reach the built site.
    if (data.draft === true) continue;

    const slug = file.replace(/\.md$/, "");
    const date = normalizeDate(data.date);
    const updated = normalizeDate(data.updated);
    if (!slug || !asString(data.title) || !date) {
      throw new Error(`Invalid blog post "${file}": title and date (YYYY-MM-DD) are required.`);
    }

    posts.push({
      slug,
      title: asString(data.title),
      cat: asString(data.category, "Insights"),
      lead: asString(data.excerpt),
      read: asString(data.readTime, "5 min read"),
      date,
      updated: updated || undefined,
      image: asString(data.image) || undefined,
      relatedServices: asStringList(data.relatedServices),
      html: marked.parse(content, { gfm: true, async: false }),
    });
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

let cache: Insight[] | null = null;

/** All published posts, newest first. */
export function getInsights(): Insight[] {
  if (!cache) cache = loadInsights();
  return cache;
}

/** A single published post by slug, or undefined. */
export function getInsight(slug: string): Insight | undefined {
  return getInsights().find((post) => post.slug === slug);
}
