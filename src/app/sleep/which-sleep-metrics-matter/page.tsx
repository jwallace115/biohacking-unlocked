import type { Metadata } from "next";
import Link from "next/link";
import GuideLink from "@/components/GuideLink";
import { ArticleSchema } from "@/components/JsonLd";
import ArticleDates from "@/components/ArticleDates";

const title = "Which Sleep Metrics Are Worth Paying Attention To?";
const description = "Start with when you sleep and how long you sleep. Treat stages and scores as estimates, not grades.";
const path = "/sleep/which-sleep-metrics-matter";
const published = "2026-12-21";

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { type: "article", title, description, url: path, publishedTime: published, modifiedTime: "2026-12-29" },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 text-navy md:py-20">
      <ArticleSchema headline={title} description={description} path={path}
        datePublished={published} dateModified="2026-12-29" editorialAuthor
        breadcrumbs={[{ name: "Sleep Guides", path: "/sleep" }, { name: title, path }]} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
        <Link href="/" className="text-accent-dark underline">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/sleep" className="text-accent-dark underline">Sleep Guides</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="mt-5 text-3xl font-bold md:text-5xl">{title}</h1>
      <ArticleDates path={path} published={published} />
      <p className="mt-4 text-lg leading-relaxed">{description}</p>
      <section className="mt-8"><h2 className="text-xl font-bold">{"Start with timing"}</h2><p className="mt-2 leading-relaxed text-navy/80">{"Look at bedtime and wake time across a week instead of trying to explain a single night. If you work shifts, compare like with like: work nights with work nights, and days off with days off."}</p></section>
      <section className="mt-8"><h2 className="text-xl font-bold">{"Look at duration next"}</h2><p className="mt-2 leading-relaxed text-navy/80">{"Use total sleep time as a rough trend, not a stopwatch. A tracker can mistake quiet wakefulness for sleep. Compare the estimate with how the night felt and whether you know you were awake."}</p></section>
      <section className="mt-8"><h2 className="text-xl font-bold">{"Put stages and scores in context"}</h2><p className="mt-2 leading-relaxed text-navy/80">{"Deep, light and REM minutes are model estimates. A study of seven devices found inconsistent sleep-stage performance and more difficulty with wake detection than sleep detection. It did not test today's Apple Watch or Oura models, so treat it as a lesson about measurement, not a product ranking."}</p></section>
      <section className="mt-8"><h2 className="text-xl font-bold">{"What to do with the data"}</h2><p className="mt-2 leading-relaxed text-navy/80">{"Pick one question you can answer, such as whether your schedule is becoming more consistent. Compare a week of timing and duration against your own baseline. If a score is making you worry but is not helping you make a decision, you can ignore it."}</p></section>
      <section className="mt-8 space-y-3 leading-relaxed text-navy/80"><h2 className="text-xl font-bold text-navy">{"Why consistency and efficiency deserve attention"}</h2><p>{"A December 2026 study pooled cross-sectional data from 14,085 adults across five countries. Short duration, irregularity and lower efficiency, estimated with thigh-worn accelerometers, were each associated with worse cardiometabolic markers; irregularity plus low efficiency were associated with worse markers even in the adequate-duration group. These are associations with a composite risk score, not proof that changing a wearable metric prevents disease. The newer sleep-stage meta-analysis also found heterogeneous agreement with sleep-lab stages."}</p></section>
      <section className="mt-8">
        <h2 className="text-xl font-bold">Sources</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li><a className="text-accent-dark underline" href={"https://pubmed.ncbi.nlm.nih.gov/43191616/"}>{"ProPASS consortium study"}</a></li>
          <li><a className="text-accent-dark underline" href={"https://pubmed.ncbi.nlm.nih.gov/43207355/"}>{"December 2026 stage classification review"}</a></li>
          <li><a className="underline" href={"https://pubmed.ncbi.nlm.nih.gov/33378539/"}>{"Chinoy et al., Sleep (2021): comparison with polysomnography"}</a></li>
          <li><a className="underline" href={"https://www.apple.com/health/pdf/Estimating_Sleep_Stages_from_Apple_Watch_Oct_2025.pdf"}>{"Apple: Estimating Sleep Stages from Apple Watch"}</a></li>
          <li><a className="underline" href={"https://support.ouraring.com/hc/en-us/articles/11752397946003-Sleep-Stages"}>{"Oura: Sleep stages in the app"}</a></li>
        </ul>
      </section>
      <aside className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-xl font-bold">Read next</h2>
        <GuideLink from={path} href="/sleep/apple-watch-vs-oura" className="mt-2 inline-block font-semibold text-accent-dark underline">{"Apple Watch vs. Oura for Sleep Tracking"}</GuideLink>
        <p className="mt-3"><GuideLink from={path} href="/sleep/can-you-catch-up-on-sleep" className="text-accent-dark underline">Can you catch up on sleep?</GuideLink></p>
        <p className="mt-3"><GuideLink from={path} href="/sleep/why-is-my-hrv-so-low" className="text-accent-dark underline">Why is my HRV so low?</GuideLink></p>
        <p className="mt-3"><GuideLink from={path} href="/sleep/tired-despite-high-sleep-score" className="text-accent-dark underline">Why am I still tired despite a high sleep score?</GuideLink></p>
        <p className="mt-3"><a href="/downloads/sleep-data-cheat-sheet.html" className="text-accent-dark underline">View or print the sleep-data cheat sheet</a></p>
      </aside>
      <p className="mt-6 text-sm text-navy/70">For general education. A wearable is not a substitute for clinical evaluation of a sleep problem.</p>
    </article>
  );
}
