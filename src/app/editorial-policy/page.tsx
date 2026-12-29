import type { Metadata } from "next";
import Link from "next/link";

const [title, intro, path, sections] = ["Editorial Policy", "How we separate study findings, regulatory status and editorial interpretation.", "/editorial-policy", [["Evidence standards", "We link to identifiable original studies and official materials where available. We distinguish animal experiments, human studies and outcomes that matter to patients. A finding in one product or population should not be generalized to another without evidence."], ["Regulatory coverage", "An advisory vote, a proposed rule, a final rule and approval of a specific drug product are different events. Follow dates and links to agency records; do not rely on an old headline as a current status check."], ["Corrections and commercial relationships", "We revise factual claims when a cited source does not support them. Prior peptide vendor rankings and affiliate links are paused while we review the evidence. This is an educational site and does not give instructions for using unapproved products. Send corrections through the contact page."], ["How we record dates", "Published is the verified original publication date, when we can establish it. Last revised describes a substantive content change. Research checked records a targeted scan of relevant research, regulator updates and cited evidence; it does not mean every study has been systematically reviewed, medically peer reviewed, or independently reproduced. Existing articles with no material changes retain their revision dates."]]] as const;
export const metadata: Metadata = { title, description: intro, alternates: { canonical: path } };

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 text-navy md:py-20">
      <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-navy/70">Updated December 29, 2026</p>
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
