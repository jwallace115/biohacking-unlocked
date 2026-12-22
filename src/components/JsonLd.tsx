import { AUTHOR, SITE_NAME, SITE_URL, SITE_TAGLINE } from "@/lib/site";

type Json = Record<string, unknown>;

function Script({ data }: { data: Json }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const ORG_ID = `${SITE_URL}/#organization`;
const AUTHOR_ID = `${SITE_URL}/#author`;

/**
 * Sitewide identity graph. Rendered once in the root layout.
 * Establishes who publishes this site and who writes it — the
 * E-E-A-T signals a health-adjacent site needs machine-readable.
 */
export function SiteSchema() {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": ORG_ID,
            name: SITE_NAME,
            url: SITE_URL,
            slogan: SITE_TAGLINE,
            description:
              "Research-first education on peptides, sleep and biohacking tools. Facts are cited, evidence is labeled, and uncertainty is stated clearly.",
            founder: { "@id": AUTHOR_ID },
          },
          {
            "@type": "Person",
            "@id": AUTHOR_ID,
            name: AUTHOR.name,
            jobTitle: AUTHOR.jobTitle,
            description: AUTHOR.description,
            url: AUTHOR.url,
            worksFor: { "@id": ORG_ID },
          },
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: SITE_NAME,
            publisher: { "@id": ORG_ID },
          },
        ],
      }}
    />
  );
}

export type Faq = { q: string; a: string };
export type Crumb = { name: string; path: string };

/**
 * Per-article graph: what the page is, who wrote it, where it sits in
 * the site hierarchy, and any genuine Q&A it contains.
 */
export function ArticleSchema({
  headline,
  description,
  path,
  dateModified,
  datePublished,
  breadcrumbs = [],
  faqs,
  editorialAuthor = false,
  omitUnknownPublicationDate = false,
}: {
  headline: string;
  description: string;
  path: string;
  dateModified: string;
  datePublished?: string;
  breadcrumbs?: Crumb[];
  faqs?: Faq[];
  editorialAuthor?: boolean;
  omitUnknownPublicationDate?: boolean;
}) {
  const url = `${SITE_URL}${path}`;
  const graph: Json[] = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline,
      description,
      url,
      mainEntityOfPage: url,
      ...(!omitUnknownPublicationDate || datePublished ? { datePublished: datePublished ?? dateModified } : {}),
      dateModified,
      author: editorialAuthor
        ? { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL }
        : { "@id": AUTHOR_ID },
      publisher: { "@id": ORG_ID },
      isAccessibleForFree: true,
    },
  ];

  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...breadcrumbs];
  if (trail.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
      })),
    });
  }

  // Only emit FAQPage for genuine question-form content that is
  // actually visible on the page.
  const realQuestions = (faqs ?? []).filter((f) => f.q.trim().endsWith("?"));
  if (realQuestions.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: realQuestions.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return <Script data={{ "@context": "https://schema.org", "@graph": graph }} />;
}
