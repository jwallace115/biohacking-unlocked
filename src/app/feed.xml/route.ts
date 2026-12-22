import { latestArticles } from "@/lib/article-catalog";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const escapeXml = (value: string) => value.replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
})[char] ?? char);

export function GET() {
  const items = latestArticles.map(article => {
    const url = escapeXml(SITE_URL + article.href);
    return `<item><title>${escapeXml(article.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escapeXml(article.description)}</description><category>${escapeXml(article.category)}</category><pubDate>${new Date(article.published!+"T00:00:00Z").toUTCString()}</pubDate></item>`;
  }).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(SITE_NAME)}</title><link>${SITE_URL}</link><description>Research-first biohacking guides and new articles.</description><language>en-us</language><atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>\n${items}\n</channel></rss>`, {headers:{"Content-Type":"application/rss+xml; charset=utf-8"}});
}
