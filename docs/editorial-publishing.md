# Editorial publishing workflow

The homepage, article archive, topic feeds, sitemap and RSS are populated from one generated catalog. To publish a new indexable article, use a static canonical `metadata` export, matching `alternates.canonical`, `openGraph.type: "article"`, a real `publishedTime` (original publication date) and a plain-language title and description. Optional local `openGraph.images` under /images/editorial/ supplies both homepage and social imagery. Use representative 1200 × 675 or larger originals; do not imply a clinical result with illustrative graphics. No new manual homepage entry is required.

For substantive revisions, preserve the original date. Record `updated` and a factual `note` against the route in src/lib/article-updates.json and reflect the real date in the article metadata and visible byline where applicable. Do not refresh dates just to appear new. Unverified original dates intentionally stay blank. New articles are sorted by publication date, not revision date; latest updates appear separately.

`npm run catalog:generate` rebuilds the catalog; `npm run catalog:check` checks it. The normal production build generates it automatically. Run lint, TypeScript and production build; verify the live article, homepage and archive, canonical and OG metadata, topic hub, sitemap and RSS.

Maintain evidence standards, no vendor promotion or new newsletter signup until reviewed and approved. Keep the private research notes out of public source-control changes. Measure clicks with existing guide_link_click (home, archive, article to article); use Search Console, GA4 and AI referral metrics where supported. Do not infer actual indexing or citation from crawler availability.
