import cms from "@/content/cms-data.json";
import settings from "@/content/settings.json";

/**
 * Content is managed in Payload CMS (https://cms.clickboostmedia.com/admin) and
 * pulled into `content/cms-data.json`, `content/settings.json` and
 * `content/blogs/*.md` by `scripts/sync-payload.mjs` before each build.
 */
export const site = settings;

export type NavItem = { href: string; label: string };

export const nav: NavItem[] = cms.nav;

export type Service = {
  slug: string;
  title: string;
  navLabel: string;
  tags: string;
  tagline: string;
  intro: string;
  items: string[];
  /** Optional deeper sections, rendered after the intro. */
  sections?: { eyebrow: string; title: string; body?: string; bullets?: string[] }[];
  /** Optional comparison table. */
  compare?: { title: string; lead?: string; head: string[]; rows: string[][] };
  steps?: { title: string; body: string }[];
  faqs?: { q: string; a: string }[];
  image: string;
  alt: string;
  position?: string;
  metaTitle: string;
  metaDescription: string;
};

export const services = cms.services as unknown as Service[];

export const caseStudies = cms.caseStudies as unknown as {
  name: string;
  industry: string;
  services: string;
  metrics: [string, string][];
}[];

export type Plan = {
  name: string;
  was: string;
  price: string;
  featured?: boolean;
  features: [string, string][];
};

export const plans = cms.plans as unknown as Plan[];

export type Comparison = { title: string; columns: string[]; rows: string[][] };

export const comparisons = cms.comparisons as unknown as Comparison[];

export const pricingFaqs: { q: string; a: string }[] = cms.pricingFaqs;

export const principles = cms.principles as unknown as [string, string][];

export const homeFaqs: { q: string; a: string }[] = cms.homeFaqs;
