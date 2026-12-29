import Link from "next/link";
import GuideLink from "@/components/GuideLink";
import { ArticleSchema } from "@/components/JsonLd";
import { SITE_NAME } from "@/lib/site";

type Lines = readonly (readonly [string, string])[];

export default function EvidenceArticle({
  title, intro, path, sections, sources, nextPath, nextTitle, correction, reviewed = "2026-12-21",
}: {
  title: string; intro: string; path: string; sections: Lines; sources: Lines;
  nextPath: string; nextTitle: string; correction: string; reviewed?: string;
}) {
  const isSleep = path.startsWith("/sleep/");
  const hub = isSleep ? "/sleep" : "/peptides";
  const hubTitle = isSleep ? "Sleep Guides" : "Peptide Research";
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 text-navy md:py-20">
      <ArticleSchema headline={title} description={intro} path={path}
        dateModified={reviewed} editorialAuthor omitUnknownPublicationDate
        breadcrumbs={[{ name: hubTitle, path: hub }, { name: title, path }]} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm">
        <Link href="/" className="text-accent-dark underline">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href={hub} className="text-accent-dark underline">{hubTitle}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="mt-5 text-3xl font-bold md:text-5xl">{title}</h1>
      <p className="mt-2 text-sm text-navy/70">
        <Link href="/editorial-policy" className="underline">{SITE_NAME}</Link>
        {" · Reviewed "}<time dateTime={reviewed}>{new Date(reviewed + "T00:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
      </p>
      <p className="mt-5 text-lg leading-relaxed">{intro}</p>
      <p className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed">{correction}</p>
      {sections.map(([heading, body]) => (
        <section key={heading} className="mt-8">
          <h2 className="text-xl font-bold">{heading}</h2>
          <p className="mt-2 leading-relaxed text-navy/80">{body}</p>
        </section>
      ))}
      {sources.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-bold">Sources</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            {sources.map(([name, url]) => <li key={url}><a className="text-accent-dark underline" href={url}>{name}</a></li>)}
          </ul>
        </section>
      )}
      <aside className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-xl font-bold">Read next</h2>
        <GuideLink from={path} href={nextPath} className="mt-2 inline-block font-semibold text-accent-dark underline">{nextTitle}</GuideLink>
        {isSleep && <p className="mt-3"><a href="/downloads/sleep-data-cheat-sheet.html" className="text-accent-dark underline">Print the sleep-data cheat sheet</a></p>}
        {!isSleep && path !== "/fda-peptide-status" && <p className="mt-3"><Link href="/fda-peptide-status" className="text-accent-dark underline">FDA status and official sources</Link></p>}
      </aside>
      <p className="mt-6 text-sm text-navy/70">For general education. This is not medical advice.</p>
    </article>
  );
}
