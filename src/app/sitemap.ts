import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { articles } from "@/lib/article-catalog";

const hubs = ["/articles", "/peptides", "/sleep", "/start-here"];
const sitePages = ["/about", "/editorial-policy", "/contact", "/disclaimer", "/privacy-policy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...hubs.map((path) => ({ url: SITE_URL + path, changeFrequency: "weekly" as const, priority: 0.85 })),
    ...articles.map((article) => ({
      url: SITE_URL + article.href,
      lastModified: article.updated ?? article.published,
      changeFrequency: "weekly" as const,
      priority: article.href === "/fda-peptide-status" ? 0.9 : 0.75,
    })),
    ...sitePages.map((path) => ({ url: SITE_URL + path, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
