import type { Metadata } from "next";
import { articles } from "@/lib/article-catalog";
import ArticleArchive from "./ArticleArchive";

const title = "Latest Articles & Research Archive";
const description = "Browse research-first guides on sleep, wearables, recovery and peptides. Search by question or filter by topic.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/articles" },
  openGraph: { type: "website", url: "/articles", title, description },
};

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-16">
      <p className="text-xs font-bold uppercase tracking-widest text-green-800">Biohacking Unlocked / Research Library</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-5xl">Latest Articles</h1>
      <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-slate-700">
        Find an answer, explore a topic, or see what we&apos;ve published lately. Articles with a confirmed publication date appear first.
      </p>
      <ArticleArchive entries={articles} />
    </div>
  );
}
