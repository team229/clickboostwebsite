import type { Metadata } from "next";
import LegacyRedirect, { legacyRedirectMetadata } from "@/components/LegacyRedirect";

// Retired service URL from the previous site; the current AI SEO page is /ai-seo/.
export const metadata: Metadata = legacyRedirectMetadata("/ai-seo/");

export default function LegacyAiIntegration() {
  return <LegacyRedirect target="/ai-seo/" />;
}
