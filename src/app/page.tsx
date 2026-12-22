import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GuideLink from "@/components/GuideLink";
import { articles, latestArticles, updatedArticles, formatArticleDate, type ArticleEntry } from "@/lib/article-catalog";
import { articleImage } from "@/lib/article-images";

const description = "Research-first answers to everyday questions about sleep, wearables, peptides and biohacking. Human evidence, plain English, and no hype.";
export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  title: "Biohacking Unlocked — Research-First Biohacking Guides",
  description,
  openGraph: { type: "website", url: "/", title: "Biohacking Unlocked — Research-First Biohacking Guides", description, images: [{url:"/images/editorial/research.png",width:1200,height:675,alt:"Illustration of a research document and magnifying glass"}] },
  twitter: { card: "summary_large_image", title: "Biohacking Unlocked — Research-First Biohacking Guides", description, images: ["/images/editorial/research.png"] },
};

const picks = [
  "/sleep/what-sleep-trackers-actually-measure",
  "/fda-peptide-status",
  "/peptides/bpc-157",
  "/peptide-coa-explained",
];

function ArticleVisual({ article, featured = false }: { article: ArticleEntry; featured?: boolean }) {
  const img = articleImage(article.href);
  return <div className="relative aspect-video overflow-hidden rounded-lg bg-navy">
    <Image src={img} alt="" fill preload={featured} sizes={featured ? "(min-width: 1024px) 52vw, (min-width: 640px) 80vw, 120px" : "(min-width: 1024px) 160px, 112px"} className="object-cover transition-transform duration-300 group-hover:scale-[1.025]" />
  </div>;
}
function ArticleMeta({ article }: { article: ArticleEntry }) {
  return <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium">
    <span className="uppercase tracking-wider text-emerald-800">{article.category}</span>
    {article.published && <><span aria-hidden="true" className="text-slate-400">·</span><time dateTime={article.published} className="text-slate-600">{formatArticleDate(article.published)}</time></>}
  </div>;
}

export default function HomePage() {
  const [featured, ...recent] = latestArticles.slice(0,4);
  const editors = picks.flatMap(href => articles.filter(a=>a.href===href));
  const updates = updatedArticles.filter(a => a.updated && a.updateNote && a.updated !== a.published).slice(0,3);
  return (
    <>
      <section className="border-b border-slate-200 bg-[#f5f8f4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:py-8 md:flex-row md:items-end md:justify-between md:gap-8">
          <div>
            <p className="mb-2 hidden text-[11px] font-bold uppercase tracking-[.18em] text-emerald-800 sm:block">Evidence first. Hype never.</p>
            <h1 className="max-w-3xl text-[1.8rem] font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[2.65rem]">Biohacking, no hype. Just the research.</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">Understand the science behind sleep, recovery, wearables and emerging health research.</p>
          </div>
          <Link href="/start-here" className="shrink-0 text-sm font-semibold text-emerald-800 underline decoration-emerald-800/30 underline-offset-4 hover:decoration-emerald-800">New here? Start with our guides →</Link>
        </div>
      </section>

      <section aria-labelledby="latest-heading" className="mx-auto max-w-6xl px-5 py-6 sm:py-10">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
          <h2 id="latest-heading" className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">Latest Articles</h2>
          <Link href="/articles" className="text-sm font-semibold text-emerald-800 hover:underline">View all articles →</Link>
        </div>
        {featured && <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-9">
          <GuideLink from="/" href={featured.href} className="group grid grid-cols-[120px_minmax(0,1fr)] items-start gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 sm:block">
            <ArticleVisual article={featured} featured />
            <div className="min-w-0 sm:mt-4"><ArticleMeta article={featured}/>
            <h3 className="mt-1 text-xl font-bold leading-tight tracking-tight group-hover:text-emerald-800 sm:mt-2 sm:text-3xl">{featured.title}</h3>
            <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-slate-600 sm:mt-2 sm:line-clamp-none sm:text-base">{featured.description}</p>
            <span className="mt-3 hidden text-sm font-semibold text-emerald-800 sm:inline-block">Read the research →</span></div>
          </GuideLink>
          <div className="divide-y divide-slate-200 border-t border-slate-200 lg:border-t-0">
            {recent.map(a=><GuideLink key={a.href} from="/" href={a.href} className="group grid grid-cols-[104px_1fr] items-start gap-4 py-4 first:lg:pt-0 sm:grid-cols-[145px_1fr] sm:gap-5 lg:grid-cols-[144px_1fr]">
              <ArticleVisual article={a}/>
              <div className="min-w-0"><ArticleMeta article={a}/><h3 className="mt-1 text-base font-bold leading-snug tracking-tight group-hover:text-emerald-800 sm:text-xl">{a.title}</h3><p className="mt-1 line-clamp-3 text-sm leading-relaxed text-slate-600 sm:line-clamp-none">{a.description}</p></div>
            </GuideLink>)}
          </div>
        </div>}
      </section>

      <section aria-labelledby="topics-heading" className="border-y border-slate-200 bg-[#f5f8f4]">
        <div className="mx-auto max-w-6xl px-5 py-9">
          <h2 id="topics-heading" className="text-2xl font-bold tracking-tight">Explore by topic</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Link href="/sleep" className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-emerald-700">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Sleep & wearables</p>
              <h3 className="mt-2 text-xl font-semibold">Make sense of your sleep</h3>
              <p className="mt-2 text-sm text-slate-600">Sleep trackers, recovery, heart rate variability and the numbers worth following.</p>
              <p className="mt-4 text-sm font-semibold text-emerald-800">Explore sleep guides →</p>
            </Link>
            <Link href="/peptides" className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-emerald-700">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Peptide research</p>
              <h3 className="mt-2 text-xl font-semibold">Separate the science from the claims</h3>
              <p className="mt-2 text-sm text-slate-600">Human evidence, investigational compounds, oral collagen and research safety.</p>
              <p className="mt-4 text-sm font-semibold text-emerald-800">Explore peptide guides →</p>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="picks-heading" className="mx-auto max-w-6xl px-5 py-10">
        <div className="border-b border-slate-200 pb-3"><h2 id="picks-heading" className="text-2xl font-bold tracking-tight">Editor&apos;s Picks</h2><p className="mt-1 text-sm text-slate-600">Start here for the questions that matter, even when they aren&apos;t new.</p></div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {editors.map(a=><GuideLink from="/" href={a.href} key={a.href} className="group rounded-lg border border-slate-200 p-5 hover:border-emerald-700">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">{a.category}</p><h3 className="mt-2 text-lg font-semibold group-hover:text-emerald-800">{a.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{a.description}</p>
          </GuideLink>)}
        </div>
      </section>
      {updates.length>0 && <section aria-labelledby="updates-heading" className="border-t border-slate-200 bg-[#f5f8f4]">
        <div className="mx-auto max-w-6xl px-5 py-9"><div className="flex flex-wrap items-baseline justify-between gap-3"><h2 id="updates-heading" className="text-2xl font-bold tracking-tight">Research Updates</h2><Link href="/articles" className="text-sm font-semibold text-emerald-800 hover:underline">Browse research →</Link></div>
          <p className="mt-2 text-sm text-slate-600">What changed in existing guides as evidence or official guidance evolved.</p>
          <div className="mt-4 divide-y divide-slate-200">{updates.map(a=><GuideLink from="/" href={a.href} key={a.href} className="group block py-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">Updated <time dateTime={a.updated}>{formatArticleDate(a.updated!)}</time></p>
            <h3 className="mt-1 text-lg font-semibold group-hover:text-emerald-800">{a.title}</h3><p className="mt-1 text-sm text-slate-600">{a.updateNote}</p>
          </GuideLink>)}</div>
        </div>
      </section>}

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-7 px-5 py-10 md:grid-cols-[1fr_1fr]">
          <div><p className="text-xs font-bold uppercase tracking-widest text-green-300">Our standards</p><h2 className="mt-2 text-2xl font-bold">Show the evidence. Explain its limits.</h2><p className="mt-3 text-sm leading-relaxed text-white/80">Our guides link to studies and official sources, distinguish human findings from animal research, and explain what is still unknown. This is educational research, not medical advice.</p>
            <Link className="mt-4 inline-block text-sm font-semibold text-green-300 underline" href="/editorial-policy">Read our editorial policy →</Link></div>
          <div className="border-t border-white/20 pt-5 md:border-l md:border-t-0 md:pl-7 md:pt-0"><h3 className="text-lg font-semibold">Independent education</h3><p className="mt-2 text-sm leading-relaxed text-white/80">The site is free to read. Previous research-peptide vendor recommendations and affiliate links remain paused during editorial review.</p><Link className="mt-4 inline-block text-sm font-semibold text-green-300 underline" href="/about">About Biohacking Unlocked →</Link><br/><Link className="mt-2 inline-block text-sm text-green-300 underline" href="/contact">Contact us →</Link></div>
        </div>
      </section>
    </>
  );
}
