import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { services, site } from "@/lib/content";
import { getInsights } from "@/lib/insights";

const contentUpdated = new Date("2027-01-02");
const legalUpdated = new Date("2026-11-16");

export default function sitemap(): MetadataRoute.Sitemap {
  const insights = getInsights();
  const core: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: contentUpdated, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/services/`, lastModified: legalUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/pricing/`, lastModified: legalUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/case-studies/`, lastModified: legalUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/about/`, lastModified: contentUpdated, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/contact/`, lastModified: contentUpdated, changeFrequency: "yearly", priority: 0.8 },
    { url: `${site.url}/blogs/`, lastModified: contentUpdated, changeFrequency: "weekly", priority: 0.7 },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${site.url}/${s.slug}/`,
    lastModified: ["ppc", "crm-development", "ai-seo", "web-development", "social-media", "app-development"].includes(s.slug)
      ? contentUpdated
      : legalUpdated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articles: MetadataRoute.Sitemap = insights.map((a) => ({
    url: `${site.url}/blogs/${a.slug}/`,
    lastModified: new Date(a.updated ?? a.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const legal: MetadataRoute.Sitemap = [
    { url: `${site.url}/privacy/`, lastModified: legalUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms/`, lastModified: legalUpdated, changeFrequency: "yearly", priority: 0.3 },
  ];

  return [...core, ...servicePages, ...articles, ...legal];
}
