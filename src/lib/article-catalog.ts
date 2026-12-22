import catalog from "./article-catalog.generated.json";

export type ArticleEntry = {
  href: string;
  title: string;
  description: string;
  category: string;
  published?: string;
  updated?: string;
  updateNote?: string;
  image?: string;
};

export const articles: ArticleEntry[] = catalog;

// Publication order and material revisions are intentionally separate.
export const latestArticles = articles.filter((article) => article.published);
export const updatedArticles = articles
  .filter((article) => article.updated && article.updated !== article.published)
  .sort((a, b) => (b.updated ?? "").localeCompare(a.updated ?? ""));

export function articlesForCategory(category: string) {
  return articles.filter((article) => article.category === category);
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});
export function formatArticleDate(date: string) {
  return dateFormat.format(new Date(date + "T00:00:00Z"));
}
