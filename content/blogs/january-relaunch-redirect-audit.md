---
title: Your new site went live. Did the old URLs come with it?
category: Search & Discovery
excerpt: >-
  A January relaunch is a move, not a replacement. Here is how to find the old
  addresses Google and customers still use, and give each one a sensible
  destination.
readTime: 7 min read
date: '2027-01-02'
updated: '2027-01-02'
image: ''
relatedServices:
  - web-development
  - ai-seo
draft: false
---
## A new site is a move, not a replacement

When a business launches a new website in January, the conversation usually centres on the visible parts: the new homepage, the cleaner navigation, the faster pages. What rarely gets a meeting is the quiet paperwork underneath — what happened to every address the old site used to answer on.

Search engines and returning visitors do not know a site was redesigned. They only know the URL they stored, linked to or bookmarked. If that address now returns "not found", the person or crawler is simply turned away, even when the same content exists one click away under a new name. That is how a relaunch can look successful in a launch email and still lose traffic for months.

Our own last confirmed Search Console update is a small example. In the 28 days ending 29 December 2026, it listed 16 URLs as "not found (404)" alongside 17 indexed pages. Some of those are addresses from our previous site that no longer exist. The lesson applies to any business that rebuilt, renamed pages or moved to a new platform over the holidays: the old URLs need a plan of their own.

This is a practical audit you can run in the first working week of January, before the year's campaigns start sending new traffic to the site.

## Step one: find the addresses that still matter

Start with evidence rather than a guess about which pages were popular. Four sources, checked in this order, will give you a complete list in under an hour.

**The Search Console "not found (404)" report.** Open the Pages report, filter to "Not found (404)", and export the list. These are URLs Google tried to crawl recently and could not reach. Sort by impressions or by the number of referring sources if the export includes them.

**The old sitemap.** If you still have the previous sitemap.xml, or can pull it from an archive or your developer's handover folder, compare it against the new site's sitemap. Every URL on the old list should either exist on the new site, redirect somewhere sensible, or be deliberately retired.

**Backlink and analytics data.** Any URL that external sites link to, or that people landed on in the last twelve months, deserves a destination. A page that earned links or enquiries is an asset even if the new site no longer has a direct equivalent.

**Internal links you control.** Old blog posts, campaign landing pages and footer links may still point at the previous structure. These are the easiest 404s to fix because you own the source.

## Step two: give every old URL a sensible destination

Once you have the list, sort it into three groups. The treatment differs for each.

**Same content, new address.** These should point old URL to new URL one-to-one. A page about a specific service belongs on that service's new page, not on the homepage. The closer the destination matches the original intent, the better both visitors and search engines understand the move.

**Retired page with a close neighbour.** Old campaign pages, seasonal offers or duplicate location pages may not have an exact replacement. Send them to the nearest genuinely related page. When we retired our own campaign and location URLs, we mapped them to the contact and about pages rather than the homepage, because those were the closest useful next steps.

**Removed for good.** Sometimes a page should disappear: outdated pricing, a discontinued service, a thin page that added nothing. Those get no redirect to the homepage. Leaving them as they are or retiring them cleanly is more honest than funnelling every dead end to the same sales page.

On a statically hosted site like ours, a true 301 redirect is configured at the CDN or hosting layer. Where that is not available, a small page that announces the move and forwards the visitor is a workable fallback. Either way, check what a visitor actually sees, not just what the configuration says.

## Step three: check what search engines see on the new pages

Redirects fix the old addresses. The new pages need their own housekeeping so the relaunch settles quickly.

Confirm each new page has a single, self-referencing canonical URL so Google is not choosing between variants with and without a trailing slash. Make sure the sitemap lists only the pages you want indexed, and that it reflects the new structure rather than a stale copy. Then spot-check titles and descriptions: a rebuild is a natural moment for headings to be exported from a template and left generic.

Structured data is worth a quick test too. If your new pages carry organisation, article or service schema, run one URL through a validator and confirm it parses. Broken markup rarely stops a page ranking, but it is easier to fix during launch week than to discover during an audit in autumn.

If you are also writing new service copy at the same time, our notes on [service pages beyond brand search](/blogs/service-pages-beyond-brand-search/) and the [five website checks before January traffic arrives](/blogs/five-website-checks-before-january/) cover what else to review. The redirect work and the content work go faster when they happen together.

## Step four: watch the 404 count for thirty days

A redirect map is a hypothesis until Search Console confirms it. Recrawl does not happen instantly, so expect the 404 count to move gradually rather than drop to zero overnight.

For the first month, check the Not found report and the Page indexing report once a week. New 404s may appear as Google crawls deeper into the old structure — pages that were not in your first list. Look at the referring page where the report shows one: it is often an internal link you missed.

Keep an eye on impressions for the new versions of pages that used to perform. A URL change can temporarily shuffle things while Google re-evaluates. That is normal. A steady decline over several weeks is not, and usually points at a redirect that went to a loosely related page, or content that changed meaning during the rebuild.

Also read the Crawl stats report if you have access. A spike in 404 responses that never falls is the clearest signal that some old addresses are still being requested and still unanswered.

### Write the move down

The simplest way to keep a relaunch from becoming next year's cleanup is a short record. List each retired URL, where it now points, and the date the mapping went live. Keep it next to the redirect configuration. When someone asks in March why an old landing page no longer exists, the answer is in the document rather than in a former colleague's memory.

Planning the rebuild itself with redirects in mind in the first place saves most of this work. Our article on [planning a website rebuild](/blogs/planning-website-rebuild-2027/) covers how to keep the traffic already earned while changing the site underneath. If the new site is part of a wider relaunch, the [2027 growth plan built on one lead signal](/blogs/2027-growth-plan-lead-signal/) explains how to connect it to measurement, and our [web development](/web-development/) and [AI SEO](/ai-seo/) services cover the build and the search audit side.

If you would like a second pair of eyes on the old-URL list after a move, [send us the details](/contact/) and we will look at what should be redirected, what should be retired, and what the new pages need before you spend on traffic. You can also see how we structure engagements on the [pricing](/pricing/) page.

A relaunch only counts when people can still reach you. Answering the old addresses is the cheapest insurance you can buy for the traffic the previous site already earned.
