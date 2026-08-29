import type { MetadataRoute } from "next";

const BASE_URL = "https://biohackingunlocked.com";

// Priority tiers. Every live route belongs to exactly one tier.
const tiers: { priority: number; routes: string[] }[] = [
  {
    // Revenue + regulatory authority pages
    priority: 0.9,
    routes: ["/best-peptide-sources", "/fda-peptide-status"],
  },
  {
    // Hubs
    priority: 0.85,
    routes: ["/peptides", "/sleep", "/reviews", "/start-here"],
  },
  {
    // Individual compound + stack guides
    priority: 0.8,
    routes: [
      "/peptides/bpc-157",
      "/peptides/tb-500",
      "/peptides/ghk-cu",
      "/peptides/cjc-1295",
      "/peptides/ipamorelin",
      "/peptides/sermorelin",
      "/peptides/retatrutide",
      "/peptides/melanotan-2",
      "/peptides/selank",
      "/peptides/semax",
      "/peptides/wolverine-stack",
      "/peptides/gh-stack",
    ],
  },
  {
    // Problem-focused guides
    priority: 0.75,
    routes: [
      "/peptides-for-recovery",
      "/peptides-for-skin",
      "/peptides-for-fat-loss",
      "/peptides-for-sleep",
      "/peptides-for-brain-health",
    ],
  },
  {
    // Education, safety, trust and reviews
    priority: 0.7,
    routes: [
      "/peptides/what-are-peptides",
      "/peptides/how-peptides-work",
      "/peptides/peptide-safety",
      "/peptides/how-to-store-peptides",
      "/peptides/research-vs-pharma-peptides",
      "/peptide-coa-explained",
      "/how-to-identify-fake-peptides",
      "/peptide-side-effects",
      "/peptide-quality-testing",
      "/peptide-research-safety",
      "/reviews/swiss-chems-review",
      "/sleep/why-sleep-matters-for-biohacking",
      "/sleep/what-sleep-trackers-actually-measure",
    ],
  },
  {
    // Site furniture
    priority: 0.5,
    routes: [
      "/about",
      "/editorial-policy",
      "/contact",
      "/disclaimer",
      "/privacy-policy",
    ],
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    ...tiers.flatMap((tier) =>
      tier.routes.map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: tier.priority,
      }))
    ),
  ];
}
