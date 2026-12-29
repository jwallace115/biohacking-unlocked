import Link from "next/link";
import Image from "next/image";
import { articleImage } from "@/lib/article-images";
import GuideLink from "@/components/GuideLink";
import { ArticleSchema } from "@/components/JsonLd";
import { SITE_NAME } from "@/lib/site";

export type ResearchGuideData = {
  title: string;
  description: string;
  path: string;
  published: string;
  publishedLabel: string;
  hub: { name: string; path: string };
  intro: readonly string[];
  answer: string;
  sections: readonly { heading: string; paragraphs: readonly string[]; evidence?: readonly { label: string; href: string; finding: string; limit: string }[] }[];
  sources: readonly { label: string; href: string }[];
  related: readonly { label: string; href: string }[];
  disclaimer: string;
};

function InlineReferences({ text }: { text: string }) {
  // Only static, editorially reviewed links authored within the article.
  const chunks = text.split(/(\[[^\]]+\]\((?:https:\/\/[^\s)]+|\/[^\s)]+)\))/g);
  return <>{chunks.map((chunk, index) => {
    const ref = chunk.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!ref) return chunk;
    return ref[2].startsWith("/") ?
      <Link key={index} className="text-accent-dark underline" href={ref[2]}>{ref[1]}</Link> :
      <a key={index} className="text-accent-dark underline" href={ref[2]}>{ref[1]}</a>;
  })}</>;
}

export default function ResearchGuide({ guide }: { guide: ResearchGuideData }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 text-navy md:py-20">
      <ArticleSchema headline={guide.title} description={guide.description} path={guide.path}
        datePublished={guide.published} dateModified={guide.published} editorialAuthor
        breadcrumbs={[guide.hub, { name: guide.title, path: guide.path }]} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
        <Link href="/" className="text-accent-dark underline">Home</Link><span aria-hidden="true">/</span>
        <Link href={guide.hub.path} className="text-accent-dark underline">{guide.hub.name}</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{guide.title}</span>
      </nav>
      <h1 className="mt-5 text-3xl font-bold md:text-5xl">{guide.title}</h1>
      <p className="mt-2 text-sm text-navy/70">By <Link href="/editorial-policy" className="underline">{SITE_NAME}</Link>{" · "}<time dateTime={guide.published}>{guide.publishedLabel}</time></p>
      <figure className="mt-5 overflow-hidden rounded-xl"><Image src={articleImage(guide.path)} width={1200} height={675} alt="" sizes="(min-width: 768px) 736px, 95vw" className="h-auto w-full" /></figure>
      <div className="mt-5 space-y-4 text-lg leading-relaxed">
        {guide.intro.map((p,i)=><p key={i}><InlineReferences text={p}/></p>)}
        <p className="rounded-xl border border-accent/30 bg-gray-50 p-4 text-base"><strong>The short answer:</strong> <InlineReferences text={guide.answer}/></p>
      </div>
      {guide.sections.map((section)=><section key={section.heading} className="mt-8 space-y-4 leading-relaxed text-navy/80">
        <h2 className="text-xl font-bold text-navy">{section.heading}</h2>
        {section.paragraphs.map((p,i)=><p key={i}><InlineReferences text={p}/></p>)}
        {section.evidence && <div className="grid gap-3 sm:grid-cols-2">{section.evidence.map((study)=><div key={study.label} className="rounded-xl border border-gray-200 bg-white p-4">
          <h3 className="font-semibold"><a className="text-accent-dark underline" href={study.href}>{study.label}</a></h3>
          <p className="mt-2 text-sm">{study.finding}</p>
          <p className="mt-2 text-sm text-navy/70"><strong>Keep in mind:</strong> {study.limit}</p>
        </div>)}</div>}
      </section>)}
      <section className="mt-8"><h2 className="text-xl font-bold">Sources</h2><ul className="mt-2 list-disc space-y-2 pl-5">{guide.sources.map((s)=><li key={s.href}><a className="text-accent-dark underline" href={s.href}>{s.label}</a></li>)}</ul></section>
      <aside className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-6"><h2 className="text-xl font-bold">Read next</h2>{guide.related.map((r)=><p className="mt-3" key={r.href}><GuideLink from={guide.path} href={r.href} className="font-semibold text-accent-dark underline">{r.label}</GuideLink></p>)}</aside>
      <p className="mt-6 text-sm text-navy/70">{guide.disclaimer}</p>
    </article>
  );
}
