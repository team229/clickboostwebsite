import type { Metadata } from "next";
import LegacyRedirect, { legacyRedirectMetadata } from "@/components/LegacyRedirect";

// Retired campaign URL from the previous site; audit requests go through the contact page.
export const metadata: Metadata = legacyRedirectMetadata("/contact/");

export default function LegacyFreeSeoAudit() {
  return <LegacyRedirect target="/contact/" />;
}
