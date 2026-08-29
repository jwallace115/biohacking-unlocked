import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Affiliate redirect hops are not content.
      disallow: ["/go/"],
    },
    sitemap: "https://biohackingunlocked.com/sitemap.xml",
    host: "https://biohackingunlocked.com",
  };
}
