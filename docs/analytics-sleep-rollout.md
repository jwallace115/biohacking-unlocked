# Sleep rollout measurement

1. In GA4 Traffic acquisition, compare Oct 27–Nov 23 with Nov 24–Dec 21, 2026. Use Session source / medium with Landing page + query string. Export sessions and engagement and then compare organic, direct and referrals; the emailed totals do not establish the source.
2. In Search Console, compare Performance → Queries and Pages for the same dates. In Pages, inspect example URLs for Not found (404) and Excluded by noindex from the November notices. Redirect only real moved pages to a relevant replacement, repair links to live content, and leave intentionally excluded URLs alone. Verify the production host/redirect, canonical and sitemap in URL Inspection before changing any host assumptions.
3. In a test browser, verify mobile homepage, Start Here, Sleep, and each article link. Check guide_link_click with from_page and to_guide, and newsletter_signup only after a new Kit form addition. No email address is sent to analytics. These events represent a navigation click and form acceptance; use destination page views for actual second-article loads and Kit confirmation for confirmed opt-ins. Do not treat clicks as completed reads, subscribers as sales, or counts from a tiny sample as significant.
4. Within the first full 28 days after release, compare homepage-to-guide progression and Search Console sleep clicks by source. Verify any future sleep email offer with a dedicated Kit form and actual delivery before promising it. The sleep cheat sheet is currently ungated.


## Pre-release baseline (December 21, 2026)

GA4 Traffic acquisition comparing Nov 24–Dec 21 with Oct 27–Nov 23: total sessions 145 vs 49; Direct 141 vs 47; Organic Search 2 vs 1; Referral 1 vs 0; AI Assistant 1 vs 0; Unassigned 0 vs 1. Direct is missing attributable source information, not proof that users typed the URL. The Analytics email uses different metrics (active users), so do not combine the totals. GA4 shows no key events for either interval.

Search Console showed 27 indexed and 35 not indexed: 17 alternate canonical, 10 noindex across five URLs and both host variants, 3 not found, 2 with redirects, and 3 crawled but not indexed. The missing Sleep URL now has a relevant redirect in the local build. The other missing URLs (/bpc-157-vs-tb-500 and /ghk-cu-vs-collagen) have no equivalent comparison page in this rollout and were not redirected. Search Console classifications are historical until Google recrawls. The verified live address is www, and site canonicals, robots sitemap reference, and XML sitemap now use that host.
