"use client";

import { useState } from "react";
import GuideLink from "@/components/GuideLink";
import { formatArticleDate, type ArticleEntry } from "@/lib/article-catalog";

export default function ArticleArchive({ entries }: { entries: ArticleEntry[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = [...new Set(entries.map((entry) => entry.category))].sort();
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = entries.filter((entry) => {
    const indexed = [entry.title, entry.description, entry.category].join(" ").toLowerCase();
    return (!category || entry.category === category) && terms.every((term) => indexed.includes(term));
  });

  return (
    <section aria-label="Browse the article archive">
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[1fr_13rem] sm:p-6">
        <div>
          <label htmlFor="search" className="mb-2 block text-sm font-semibold text-navy">Search articles</label>
          <input
            type="search" id="search" value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try HRV or sleep trackers"
            className="w-full scroll-mt-6 rounded-lg border border-slate-400 bg-white px-4 py-3 text-base text-navy placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
          />
        </div>
        <div>
          <label htmlFor="article-topic" className="mb-2 block text-sm font-semibold text-navy">Topic</label>
          <select id="article-topic" value={category} onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-lg border border-slate-400 bg-white px-4 py-3 text-base text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800">
            <option value="">All topics</option>
            {categories.map((label) => <option key={label}>{label}</option>)}
          </select>
        </div>
      </div>
      <p className="mb-2 mt-6 text-sm text-slate-600" role="status">
        {results.length} {results.length === 1 ? "article" : "articles"}
      </p>
      {results.length ? (
        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {results.map((entry) => (
            <li key={entry.href} className="py-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-green-800">
                {entry.category}
                {entry.published && <> · <time dateTime={entry.published}>{formatArticleDate(entry.published)}</time></>}
              </p>
              <h2 className="mt-1 text-lg font-bold text-navy sm:text-xl">
                <GuideLink href={entry.href} from="/articles"
                  className="underline-offset-4 hover:text-green-800 hover:underline focus-visible:underline">
                  {entry.title}
                </GuideLink>
              </h2>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-700">{entry.description}</p>
              {entry.updated && entry.updated !== entry.published && (
                <p className="mt-2 text-xs text-slate-600">Updated <time dateTime={entry.updated}>{formatArticleDate(entry.updated)}</time></p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-slate-200 p-6">
          <p className="font-semibold text-navy">No articles match.</p>
          <p className="mt-2 text-sm text-slate-700">Try a shorter search or choose a different topic.</p>
          <button type="button" className="mt-4 font-semibold text-green-800 underline"
            onClick={() => { setQuery(""); setCategory(""); }}>Clear filters</button>
        </div>
      )}
    </section>
  );
}
