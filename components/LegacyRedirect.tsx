import type { Metadata } from "next";
import Link from "next/link";

/** Metadata for retired URLs that permanently moved to a current page. */
export function legacyRedirectMetadata(target: string): Metadata {
  return {
    title: "Page moved",
    robots: { index: false, follow: true },
    alternates: { canonical: target },
  };
}

/**
 * Static-friendly redirect for URLs retired from the previous site: a meta
 * refresh in the document head, a JavaScript fallback and a visible link.
 */
export default function LegacyRedirect({ target }: { target: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <script dangerouslySetInnerHTML={{ __html: `window.location.replace(${JSON.stringify(target)});` }} />
      <main id="main" className="wrap" style={{ paddingTop: 64 }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>
          Page moved
        </div>
        <h1>This page has a new home.</h1>
        <p>
          Continue to <Link href={target}>{target}</Link>.
        </p>
      </main>
    </>
  );
}
