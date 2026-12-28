---
title: Launching January campaigns? Make sure your site can count the enquiries.
category: Strategy & Measurement
excerpt: >-
  January spend only teaches you something if the website can record which
  campaigns produced enquiries. Run these tracking checks before the first
  campaign goes live.
readTime: 7 min read
date: '2026-12-28'
updated: '2026-12-28'
image: ''
relatedServices:
  - ppc
  - crm-development
  - ai-seo
draft: false
---
## January campaigns inherit December's tracking

The first working week of January is when many businesses switch campaigns back on, raise budgets or launch something new. The ads, landing pages and budgets get attention. The measurement underneath often does not. That is an expensive place to have a gap: if the website cannot record which enquiries came from which campaign, the first month of the year produces spend and opinions rather than answers.

We can see the shape of that gap in our own numbers. Our analytics records visits, page views and form starts, but the event meant to count an accepted enquiry has not fired yet. Until it does, we cannot tell from the reports which channel produced a conversation. The list below is the check we are running on ourselves before January, and it works the same way for any business about to spend on ads, search or social.

## 1. Follow one test enquiry all the way to a person

Send a test through the live form from a phone and from a desktop, using an address you can check. Then follow it step by step:

- Does the page show a thank-you message the visitor can trust?
- Does the message arrive in the shared inbox or CRM your team actually reads, not a personal spam folder?
- Does the record include the service, budget, message and the page the enquiry came from?
- Does a reply reach the sender, and does it come from an address they can answer?

If any step fails, fix it before adding spend. A form that silently fails is more expensive than a page that loads slowly. Our guide to [tracing the path from ad to follow-up](/blogs/clicks-but-few-enquiries/) covers the handoffs between the ad, the page, the form and the sales reply.

## 2. Agree on the one event that means "enquiry"

Traffic and page views are not leads. Pick a single event that should fire only when an enquiry has been accepted: a form submission the site confirmed, a call that connected, a meeting that was booked. In Google Analytics 4, mark that event as a key event so it appears on the home report and can be split by campaign and landing page.

Keep early signals separate. A form start, a phone-number click or a scroll depth event tells you something useful about friction, but none of them is the same as a conversation. Mixing them makes a busy month look successful when nobody actually asked for a quote. This is the same principle behind [choosing one lead signal](/blogs/2027-growth-plan-lead-signal/) for your whole growth plan.

Keep personal details out of analytics too. The event only needs facts such as the form name, the service chosen and the page path. Names, email addresses and messages belong in your inbox or CRM.

## 3. Put campaign tags on every January link

UTM parameters tell analytics where a visit came from when the referrer cannot. Agree on a short naming sheet before the first campaign goes live: source, medium, campaign name, and optionally content or term for a specific ad or link. Write everything in lowercase and use the same separators each time, so reports group cleanly instead of showing five spellings of the same campaign.

Tag the links you control: ads, email signatures, newsletters, social bios and partner mentions. Do not tag links between pages on your own website, because that overwrites the original source of the visit. If January includes a new campaign name, create a fresh sheet for it rather than reusing last quarter's tags.

## 4. Check that the landing page keeps the ad's promise

When an ad promises a specific outcome, the landing page should repeat that promise in the first screen, in plain words. A visitor who clicks an ad about paid search should not land on a generic homepage and have to hunt for the service. If your form lives on a separate contact page, ask your developer whether a link can pre-select the service, so the visitor does not have to choose it twice.

Then test the page the way a prospect will meet it: on a real phone, on mobile data, not only on office wi-fi. Check that the page loads without layout jumps, that the form fields are easy to tap, and that the phone number and email link work. If you are also launching new pages or a new site in January, run the [five website checks before traffic arrives](/blogs/five-website-checks-before-january/) as well.

## 5. Record the baseline before the first click

Before anything launches, save a snapshot to compare against later. In Google Search Console, note clicks, impressions, click-through rate and average position for the last 28 days, plus the top queries and pages. In Google Analytics, note active users, sessions, views and key events for the same window. Add the date range next to the numbers; a screenshot without dates is hard to interpret six weeks later.

This matters most for seasonal businesses, where January traffic can look impressive or disappointing simply because the month is unusual. Comparing January with the previous January, or with your [monthly scorecard](/blogs/2027-website-scorecard-numbers/), is fairer than comparing it with December.

## 6. Decide what you will do if nothing shows up

If a campaign has been running for several days, the contact form works when you test it, and key events still show zero, work through the chain in order. Check that the analytics tag is present on the landing page and on every thank-you page. Check that the event fires only after the form endpoint accepts the submission, not when the button is clicked. Check whether a consent banner blocks tags before consent, and whether the event is actually marked as a key event in the right property. A browser tag inspector or GA4 DebugView, together with a test enquiry, will show you which link in the chain is open.

Write down who owns the fix and by when. Waiting until the end of the month to notice a tracking gap is how January budgets get judged on numbers that were never complete. The same logic applies to the wider [marketing budget decisions](/blogs/2027-marketing-budget-decisions/) you made for 2027.

## A ten-minute list before launch

- Send a test enquiry from a phone and a desktop and confirm it reaches a person.
- Name the one accepted-enquiry event and mark it as a key event in analytics.
- Agree the campaign tags for every January link.
- Open each ad's landing page on a phone and check the message matches the ad.
- Save last month's search and analytics numbers with their date range.
- Check the reports again at the end of the first full week and investigate zeros.

If you would rather have someone check the chain for you, look at our [paid media](/ppc/), [CRM development](/crm-development/) and [AI SEO](/ai-seo/) services, see [pricing](/pricing/) or [get in touch](/contact/) with a time that suits you.
