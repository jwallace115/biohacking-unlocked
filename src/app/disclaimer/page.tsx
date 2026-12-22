import type { Metadata } from "next";
import Link from "next/link";

const [title, intro, path, sections] = ["Disclaimer", "For general education, not medical, legal or purchasing advice.", "/disclaimer", [["Health information", "Nothing on Biohacking Unlocked is intended to diagnose, treat, cure or prevent disease. Speak with a qualified health professional about decisions relating to your own health. Approved products, compounded products and research-labeled products have different regulatory status. An assay, certificate or market listing does not establish safety, effectiveness or approval."], ["Editorial and commercial context", "Research and regulatory status change. Check the specific official source and its date. Previous affiliate links to research peptide sellers are paused; historical relationships should not be treated as endorsements. Links to official sources are provided for reference."]]] as const;
export const metadata: Metadata = { title, description: intro, alternates: { canonical: path } };

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 text-navy md:py-20">
      <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-navy/70">Updated December 21, 2026</p>
      <p className="mt-5 text-lg">{intro}</p>
      {sections.map(([heading, body]) => (
        <section key={heading} className="mt-8">
          <h2 className="text-xl font-bold">{heading}</h2>
          <p className="mt-2 leading-relaxed text-navy/80">{body}</p>
        </section>
      ))}
      <Link href="/contact" className="mt-8 inline-block text-accent-dark underline">Contact us or report a correction</Link>
    </article>
  );
}
