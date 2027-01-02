export type Img = { src: string; alt: string };

/**
 * Shared artwork. Every image has descriptive alt text because the art carries
 * meaning in this design rather than being decorative wallpaper.
 */
export const IMG = {
  hero: { src: "/assets/hero.webp", alt: "Sculptural vermilion ribbon rising through a sunlit architectural space" },
  ribbon: { src: "/assets/ribbon.jpg", alt: "Close view of a glossy vermilion ribbon sculpture" },
  spheres: { src: "/assets/spheres.jpg", alt: "Faceted cream sphere and chrome sphere on a concrete podium" },
  glow: { src: "/assets/glow.jpg", alt: "Warm light falling across a ribbon sculpture and chrome sphere" },
  sculpture: { src: "/assets/sculpture.jpg", alt: "Interlocking vermilion ribbons beside a faceted sphere on a concrete podium" },
  partnership: { src: "/assets/partnership.jpg", alt: "Two interlocked rings, one vermilion and one cream, symbolising partnership" },
  contact: { src: "/assets/contact.jpg", alt: "A cream sphere and a chrome sphere beneath a vermilion ring" },
};

export const pool: Img[] = [IMG.ribbon, IMG.spheres, IMG.glow];

const alts: Record<string, string> = {
  "websites-and-apps": "A browser window rendered in cream and vermilion",
  "seo-and-ai-search": "A vermilion magnifying glass holding a chrome sphere",
  "paid-media": "Ascending cream bars with a vermilion peak and a chrome sphere on top",
  "social-and-creative": "Overlapping rounded tiles in vermilion, cream and graphite",
  "app-store-optimization": "A vermilion app icon with a faceted sphere",
  "crm-and-automation": "A chain of interlocked vermilion links",
  "search-beyond-the-search-bar": "A chrome sphere orbited by vermilion rings",
  "better-website-better-conversations": "Two chat bubbles, one vermilion and one cream",
  "connected-growth": "Ascending steps topped by spheres and a sweeping vermilion ribbon",
  "2027-growth-plan-lead-signal": "Interlocked vermilion links representing a connected search, website and CRM measurement system",
  "service-pages-beyond-brand-search": "A vermilion magnifying glass holding a chrome sphere",
  "what-ai-assistants-say-about-your-business": "A vermilion magnifying glass holding a chrome sphere",
  "clicks-but-few-enquiries": "Ascending cream bars with a vermilion peak and a chrome sphere on top",
  "2027-marketing-budget-decisions": "Ascending cream bars with a vermilion peak and a chrome sphere on top",
  "five-website-checks-before-january": "A browser window rendered in cream and vermilion",
  "2027-website-scorecard-numbers": "A chain of interlocked vermilion links",
  "planning-website-rebuild-2027": "A browser window rendered in cream and vermilion",
  "january-campaign-tracking-checklist": "Ascending cream bars with a vermilion peak and a chrome sphere on top",
  "first-90-days-2027-growth-roadmap": "A browser window rendered in cream and vermilion",
  "january-buyers-about-page-checklist": "A browser window rendered in cream and vermilion",
  "app-or-mobile-website-2027-decision": "A browser window rendered in cream and vermilion",
  "january-paid-search-reset-2027": "Ascending cream bars with a vermilion peak and a chrome sphere on top",
  "january-relaunch-redirect-audit": "A browser window rendered in cream and vermilion",
};

const insightSrc: Record<string, string> = {
  "2027-growth-plan-lead-signal": "/assets/services/crm-and-automation.jpg",
  "service-pages-beyond-brand-search": "/assets/services/seo-and-ai-search.jpg",
  "what-ai-assistants-say-about-your-business": "/assets/services/seo-and-ai-search.jpg",
  "clicks-but-few-enquiries": "/assets/services/paid-media.jpg",
  "2027-marketing-budget-decisions": "/assets/services/paid-media.jpg",
  "five-website-checks-before-january": "/assets/services/websites-and-apps.jpg",
  "2027-website-scorecard-numbers": "/assets/services/crm-and-automation.jpg",
  "planning-website-rebuild-2027": "/assets/services/websites-and-apps.jpg",
  "january-campaign-tracking-checklist": "/assets/services/paid-media.jpg",
  "first-90-days-2027-growth-roadmap": "/assets/services/websites-and-apps.jpg",
  "january-buyers-about-page-checklist": "/assets/services/websites-and-apps.jpg",
  "app-or-mobile-website-2027-decision": "/assets/services/websites-and-apps.jpg",
  "january-paid-search-reset-2027": "/assets/services/paid-media.jpg",
  "january-relaunch-redirect-audit": "/assets/services/websites-and-apps.jpg",
};

export const serviceImg = (slug: string, title: string): Img => ({
  src: `/assets/services/${slug}.jpg`,
  alt: alts[slug] ?? `${title}: brand artwork`,
});

export const insightImg = (slug: string, title: string, image?: string): Img => ({
  src: image || insightSrc[slug] || `/assets/insights/${slug}.jpg`,
  alt: alts[slug] ?? title,
});
