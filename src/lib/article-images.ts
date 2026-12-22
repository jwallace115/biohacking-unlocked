import { articles } from "@/lib/article-catalog";

// Original illustrations, not clinical diagrams or measured data.
export function articleImage(href: string): string {
  return articles.find(a=>a.href === href)?.image ?? "/images/editorial/research.png";
}
