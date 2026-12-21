import type { Metadata } from "next";
import LegacyRedirect, { legacyRedirectMetadata } from "@/components/LegacyRedirect";

// Retired URL from the previous site; service areas and company details live on the about page.
export const metadata: Metadata = legacyRedirectMetadata("/about/");

export default function LegacyLocations() {
  return <LegacyRedirect target="/about/" />;
}
