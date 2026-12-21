import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegacyRedirect, { legacyRedirectMetadata } from "@/components/LegacyRedirect";

/**
 * Retired /blog/* URLs from the previous site. Each maps to the closest
 * current page so old links and search results land on useful content
 * instead of a 404. These pages stay out of the sitemap and navigation.
 */
const legacyPosts: Record<string, string> = {
  "entity-based-seo": "/ai-seo/",
  "chatgpt-ads": "/ppc/",
  "geo-optimization": "/ai-seo/",
  "social-media-trends": "/social-media/",
  "ai-overviews-seo": "/ai-seo/",
  "content-llm-citations": "/ai-seo/",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legacyPosts).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const target = legacyPosts[slug];
  return target ? legacyRedirectMetadata(target) : {};
}

export default async function LegacyBlogRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const target = legacyPosts[slug];
  if (!target) notFound();
  return <LegacyRedirect target={target} />;
}
