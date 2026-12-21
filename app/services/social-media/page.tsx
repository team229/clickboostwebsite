import type { Metadata } from "next";
import LegacyRedirect, { legacyRedirectMetadata } from "@/components/LegacyRedirect";

// Retired service URL from the previous site; the current social media page is /social-media/.
export const metadata: Metadata = legacyRedirectMetadata("/social-media/");

export default function LegacySocialMedia() {
  return <LegacyRedirect target="/social-media/" />;
}
