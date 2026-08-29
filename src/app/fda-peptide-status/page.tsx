import type { Metadata } from "next";
import Link from "next/link";
import AuthorByline from "@/components/AuthorByline";
import { ArticleSchema } from "@/components/JsonLd";
import EmailSignup from "@/components/EmailSignup";

export const metadata: Metadata = {
  alternates: { canonical: "/fda-peptide-status" },
  openGraph: {
    type: "article",
    url: "/fda-peptide-status",
    title: "FDA Peptide Status Tracker: What the July 2026 PCAC Vote Actually Changed",
    description: "The FDA advisory committee voted to recommend six of seven peptides for compounding in July 2026 \u2014 over its own scientists' objections. Here is what the vote did, what it did not do, and what it means if you are buying research peptides today. Updated August 2026.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FDA Peptide Status Tracker: What the July 2026 PCAC Vote Actually Changed",
    description: "The FDA advisory committee voted to recommend six of seven peptides for compounding in July 2026 \u2014 over its own scientists' objections. Here is what the vote did, what it did not do, and what it means if you are buying research peptides today. Updated August 2026.",
  },
  title: "FDA Peptide Status Tracker: What the July 2026 PCAC Vote Actually Changed",
  description:
    "The FDA advisory committee voted to recommend six of seven peptides for compounding in July 2026 — over its own scientists' objections. Here is what the vote did, what it did not do, and what it means if you are buying research peptides today. Updated August 2026.",
};

const votes = [
  {
    peptide: "BPC-157",
    indication: "Ulcerative colitis",
    tally: "8–6 (1 abstention)",
    outcome: "Recommended",
    ok: true,
    href: "/peptides/bpc-157",
  },
  {
    peptide: "TB-500",
    indication: "Wound healing",
    tally: "8–6 (1 abstention)",
    outcome: "Recommended",
    ok: true,
    href: "/peptides/tb-500",
  },
  {
    peptide: "KPV",
    indication: "Wound healing, inflammatory conditions",
    tally: "8–6 (1 abstention)",
    outcome: "Recommended",
    ok: true,
    href: null,
  },
  {
    peptide: "MOTS-c",
    indication: "Obesity, osteoporosis",
    tally: "7–5 (2 abstentions)",
    outcome: "Recommended",
    ok: true,
    href: null,
  },
  {
    peptide: "Semax",
    indication: "Cerebral ischemia, migraine, trigeminal neuralgia",
    tally: "8–5 (1 abstention)",
    outcome: "Recommended",
    ok: true,
    href: "/peptides/semax",
  },
  {
    peptide: "Epitalon",
    indication: "Insomnia",
    tally: "7–4 (1 abstention)",
    outcome: "Recommended",
    ok: true,
    href: null,
  },
  {
    peptide: "Emideltide (DSIP)",
    indication: "Opioid withdrawal, chronic insomnia, narcolepsy",
    tally: "Failed by one vote",
    outcome: "Not recommended",
    ok: false,
    href: null,
  },
];

const upcoming = [
  { peptide: "GHK-Cu", note: "Already recategorized to Category 1", href: "/peptides/ghk-cu" },
  { peptide: "Melanotan II", note: "Scheduled for review", href: "/peptides/melanotan-2" },
  { peptide: "Cathelicidin (LL-37)", note: "Scheduled for review", href: null },
  { peptide: "Dihexa acetate", note: "Scheduled for review", href: null },
  { peptide: "PEG-MGF", note: "Scheduled for review", href: null },
];

export default function FDAPeptideStatusPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:py-20">
      <ArticleSchema
        headline={"FDA Peptide Status Tracker: What the July 2026 PCAC Vote Actually Changed"}
        description={"The FDA advisory committee voted to recommend six of seven peptides for compounding in July 2026 \u2014 over its own scientists' objections. Here is what the vote did, what it did not do, and what it means if you are buying research peptides today. Updated August 2026."}
        path="/fda-peptide-status"
        dateModified="2026-08-01"
        breadcrumbs={[{"name": "Peptides", "path": "/peptides"}, {"name": "FDA Status Tracker", "path": "/fda-peptide-status"}]}
      />
      <nav className="mb-6 text-sm text-navy/50">
        <Link href="/peptides" className="hover:text-accent-dark">
          Peptides
        </Link>
        <span className="mx-2">/</span>
        <span className="text-navy">FDA Status Tracker</span>
      </nav>

      <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent-dark">
        Regulatory Tracker
      </span>

      <h1 className="mt-4 text-3xl font-bold text-navy md:text-4xl">
        FDA Peptide Status: What the July 2026 PCAC Vote Actually Changed
      </h1>
      <p className="mt-2 text-sm text-navy/50">Last updated: August 2026</p>
      <AuthorByline />

      <p className="mt-6 text-lg leading-relaxed text-navy/80">
        On July 23 and 24, 2026, an FDA advisory committee voted to recommend six
        of seven peptides for pharmacy compounding — over the objections of
        FDA&apos;s own scientists, who had recommended against all seven.
      </p>
      <p className="mt-4 leading-relaxed text-navy/70">
        Reporters in the room described an audible gasp when the first tally was
        read. Within a week, half the peptide internet was running headlines that
        said some version of &ldquo;FDA approves BPC-157.&rdquo;
      </p>
      <p className="mt-4 leading-relaxed text-navy/70">
        That is not what happened. It is not close to what happened. But
        something real did happen, and it is more interesting than the headlines
        — so this page tracks the actual regulatory state of every peptide in
        the process, what the vote did and did not do, and what it means
        practically if you are the kind of person who buys research peptides.
      </p>
      <p className="mt-4 leading-relaxed text-navy/70">
        Regulatory status is the part of any peptide page that goes stale
        fastest. This page is the one I update first. Where I am stating a fact,
        I am citing it. Where I am sharing my read, I am saying that out loud.
      </p>

      <div className="mt-8 rounded-lg border border-navy/10 bg-gray-50 p-5">
        <p className="text-xs font-medium uppercase tracking-widest text-navy/40">
          The short version
        </p>
        <ul className="mt-3 space-y-2">
          <li className="flex items-start gap-3 text-sm text-navy/70">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              Six peptides got favorable votes. One (DSIP) did not.
            </span>
          </li>
          <li className="flex items-start gap-3 text-sm text-navy/70">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              The votes are <strong className="text-navy">non-binding
              recommendations</strong>. FDA decides.
            </span>
          </li>
          <li className="flex items-start gap-3 text-sm text-navy/70">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              As of August 2026,{" "}
              <strong className="text-navy">
                none of these peptides can be lawfully compounded
              </strong>
              . Nothing has legally changed yet.
            </span>
          </li>
          <li className="flex items-start gap-3 text-sm text-navy/70">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              The pathway this opens runs through licensed compounding
              pharmacies and prescriptions —{" "}
              <strong className="text-navy">not the research-chemical market</strong>.
            </span>
          </li>
          <li className="flex items-start gap-3 text-sm text-navy/70">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              Realistic timeline to a final rule:{" "}
              <strong className="text-navy">12 to 24 months or longer</strong>.
            </span>
          </li>
        </ul>
      </div>

      {/* The votes */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-navy">
          How the committee voted
        </h2>
        <p className="mt-4 leading-relaxed text-navy/70">
          The Pharmacy Compounding Advisory Committee (PCAC) was considering
          whether each substance should go on the{" "}
          <strong className="text-navy">503A Bulks List</strong> — the list of
          bulk drug substances that licensed pharmacies are allowed to compound
          into medications for individual patients. Each peptide was reviewed
          against a specific proposed indication, not as a general wellness
          product.
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-navy/15 text-left">
                <th className="py-3 pr-4 font-semibold text-navy">Peptide</th>
                <th className="py-3 pr-4 font-semibold text-navy">
                  Proposed indication
                </th>
                <th className="py-3 pr-4 font-semibold text-navy">Vote</th>
                <th className="py-3 font-semibold text-navy">Outcome</th>
              </tr>
            </thead>
            <tbody>
              {votes.map((v) => (
                <tr key={v.peptide} className="border-b border-navy/5 align-top">
                  <td className="py-3 pr-4 font-medium text-navy">
                    {v.href ? (
                      <Link
                        href={v.href}
                        className="text-accent-dark underline underline-offset-2 hover:text-accent"
                      >
                        {v.peptide}
                      </Link>
                    ) : (
                      v.peptide
                    )}
                  </td>
                  <td className="py-3 pr-4 text-navy/60">{v.indication}</td>
                  <td className="py-3 pr-4 text-navy/60">{v.tally}</td>
                  <td className="py-3">
                    <span
                      className={
                        v.ok
                          ? "rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent-dark"
                          : "rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800"
                      }
                    >
                      {v.outcome}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-navy/45">
          A note on the DSIP tally: published accounts of that vote conflict —
          one reports 6–7 against with one abstention, another reports 7–6
          against with one abstention. Every source agrees it failed by a single
          vote. I am not going to pretend to a precision the record does not
          support.
        </p>

        <p className="mt-6 leading-relaxed text-navy/70">
          The part that made this meeting unusual is not the tallies. It is that{" "}
          <strong className="text-navy">
            FDA&apos;s own scientific staff had recommended against all seven
            substances
          </strong>
          , and the committee voted the other way on six of them. Russell Wesdyk,
          an FDA official presenting at the meeting, framed the agency&apos;s
          core problem bluntly: with most drugs, the question is whether it
          works. With these, he said, &ldquo;We&apos;ve never faced a problem of,
          &lsquo;What is it?&rsquo;&rdquo; — several of these peptides do not
          have universally accepted chemical formulas or adequate
          characterization.
        </p>
        <p className="mt-4 leading-relaxed text-navy/70">
          Advisory committees going against staff is not unheard of. Doing it
          seven times in two days, on substances the agency says it cannot fully
          identify, is not a normal week at FDA.
        </p>
      </section>

      {/* What it means */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-navy">
          What the vote actually does
        </h2>
        <p className="mt-4 leading-relaxed text-navy/70">
          Nothing, yet. That is not a rhetorical flourish — it is the legal
          situation.
        </p>
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-5">
          <p className="text-sm leading-relaxed text-amber-900/80">
            <strong>
              As of August 2026, these six peptides still cannot be lawfully
              compounded.
            </strong>{" "}
            PCAC recommendations are advisory and non-binding. FDA is not
            obligated to follow them, and until the agency completes formal
            rulemaking, the legal status of every substance on that list is
            exactly what it was on July 22. FDA retains full authority to take
            enforcement action against pharmacies compounding them in the
            meantime.
          </p>
        </div>
        <p className="mt-4 leading-relaxed text-navy/70">
          There is a second wrinkle that most coverage skipped. Historically, a
          substance under active FDA review got placed in{" "}
          <strong className="text-navy">Category 1</strong>, which came with a
          measure of enforcement discretion while the review played out. Since
          January 7, 2025, newly nominated substances no longer receive those
          categorical assignments automatically. A favorable PCAC vote does not
          move a peptide into Category 1 on its own. So the six peptides that
          &ldquo;won&rdquo; in July are, for now, sitting in a gap: recommended
          by a committee, unauthorized by rule, and holding no interim
          protection.
        </p>
      </section>

      {/* The road ahead */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-navy">The road ahead</h2>
        <p className="mt-4 leading-relaxed text-navy/70">
          For any of these peptides to become legally compoundable, FDA has to
          run notice-and-comment rulemaking. That process has four steps and no
          statutory deadline:
        </p>
        <ol className="mt-5 space-y-4">
          {[
            ["FDA decides whether to accept the recommendation", "The agency is not bound by the vote, though it usually follows advisory committees. Given that staff opposed all seven, this step is genuinely uncertain here in a way it normally is not."],
            ["FDA publishes a proposed rule", "This opens the substance to public comment, including submission of clinical data and safety evidence from anyone who wants to weigh in."],
            ["Public comment period", "Stakeholders submit evidence. Comments backed by real clinical data and documented patient need carry the most weight."],
            ["FDA issues a final rule", "Only at this point can a pharmacy legally compound the substance under Section 503A."],
          ].map(([title, body], i) => (
            <li key={title} className="flex items-start gap-4">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-medium text-navy">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-navy/60">
                  {body}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 leading-relaxed text-navy/70">
          How long does that take? The honest answer is that nobody knows, and
          the precedent is not encouraging for anyone in a hurry. The last time
          FDA ran this process for 503A bulk substances, the proposed rule
          published in December 2016 and the final rule did not arrive until
          February 2019 — more than two years. Legal analysts covering the July
          vote are putting the realistic range at twelve to twenty-four months or
          longer.
        </p>
        <p className="mt-4 leading-relaxed text-navy/70">
          My read: if you are waiting for the day a doctor can write you a
          prescription for compounded BPC-157, you are probably waiting until
          2027 at the earliest, and that is assuming FDA accepts the
          recommendation at all.
        </p>
      </section>

      {/* What it does not change */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-navy">
          What this does not change — including for you
        </h2>
        <p className="mt-4 leading-relaxed text-navy/70">
          This is the section I think matters most to the people actually
          reading this site, and it is the one nobody selling peptides wants to
          write.
        </p>
        <p className="mt-4 leading-relaxed text-navy/70">
          The pathway the PCAC opened runs through{" "}
          <strong className="text-navy">
            licensed 503A compounding pharmacies, dispensing against a
            prescription, for a named indication
          </strong>
          . It is a clinical pathway. If it completes, it produces a compounded
          medication prepared by a pharmacist for a specific patient.
        </p>
        <p className="mt-4 leading-relaxed text-navy/70">
          It does not touch the research-chemical market at all. The vial you can
          order online today is not becoming more legal, more regulated, more
          tested, or more legitimate because of this vote. Specifically, none of
          the following changed on July 24:
        </p>
        <ul className="mt-5 space-y-3">
          {[
            ["Research-use-only labeling", "Peptides sold under “for research purposes only / not for human consumption” labeling are in exactly the same position they were before. RUO is a legal framing, not a safety standard, and the PCAC vote does not alter it."],
            ["FDA approval status", "None of these peptides is FDA approved for any indication. Compounding authorization and drug approval are different things, and this vote was not even the former yet."],
            ["WADA status", "BPC-157 remains named on the WADA Prohibited List under S0 and is banned at all times in tested sport. A compounding recommendation has no effect on anti-doping rules."],
            ["Product quality in the gray market", "FDA’s own characterization concerns — impurities, inconsistent naming, inadequate purity testing — were raised as arguments against these substances. Those concerns describe the supply chain you are actually buying from."],
          ].map(([title, body]) => (
            <li
              key={title}
              className="rounded-lg border border-gray-200 bg-white p-4"
            >
              <p className="text-sm font-semibold text-navy">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-navy/60">
                {body}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 leading-relaxed text-navy/70">
          My honest read: if you are buying research peptides, this vote changed
          nothing about your situation. It is a genuinely interesting regulatory
          development and a real signal about where this category might be
          headed. It is not permission, and it is not a quality guarantee. The
          vendor question still matters as much as the peptide question, and{" "}
          <Link
            href="/peptide-coa-explained"
            className="font-medium text-accent-dark underline underline-offset-2 hover:text-accent"
          >
            a COA is still the only receipt you get
          </Link>
          .
        </p>
      </section>

      {/* The criticism */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-navy">
          The case against the vote
        </h2>
        <p className="mt-4 leading-relaxed text-navy/70">
          I want to be even-handed here, because this site&apos;s whole premise
          is that adults can handle the full picture. The criticism of this vote
          is substantive, and readers should know it.
        </p>
        <p className="mt-4 font-medium text-navy">On the evidence:</p>
        <p className="mt-3 leading-relaxed text-navy/70">
          For four of the seven substances — KPV, TB-500, MOTS-c, and Epitalon —
          FDA reported finding{" "}
          <strong className="text-navy">
            no human clinical studies evaluating the peptide for its proposed
            indication
          </strong>
          . Not weak studies. None. For BPC-157, the evidence base supporting the
          ulcerative colitis indication came down to a single small randomized
          trial of 53 patients from 2005 — for a serious condition that already
          has multiple FDA-approved treatments. Most of the supporting studies
          across the whole slate ran under fifteen days, which is not long enough
          to say much about substances people would use chronically.
        </p>
        <p className="mt-4 font-medium text-navy">On the committee itself:</p>
        <p className="mt-3 leading-relaxed text-navy/70">
          Writing in <em>Health Affairs Forefront</em>, critics noted that more
          than half the voting members had ties to businesses or clinics involved
          in peptide therapies, and that{" "}
          <strong className="text-navy">
            every supporting vote came from those eight members
          </strong>
          . That is the kind of pattern that deserves to be stated plainly
          whatever you think of the outcome.
        </p>
        <p className="mt-4 font-medium text-navy">On the precedent:</p>
        <p className="mt-3 leading-relaxed text-navy/70">
          The structural objection is that Section 503A compounding was designed
          for individualized patient needs — the patient who needs a dye-free
          formulation, or a liquid version of a tablet — not as a distribution
          channel for substances that have not cleared the approval process.
          Critics argue that putting these peptides on the bulks list lends them
          &ldquo;the unwarranted appearance of regulatory legitimacy&rdquo;
          without anyone having demonstrated safety or effectiveness. There is
          also a real surveillance gap: 503A pharmacies are not required to
          report adverse events to FDA, so if something goes wrong at scale, the
          agency may be slow to see it.
        </p>
        <p className="mt-4 leading-relaxed text-navy/70">
          My read: I find the peptide biology genuinely interesting, and I do not
          think &ldquo;the human data is early&rdquo; means a compound is
          worthless. But &ldquo;early&rdquo; and &ldquo;ready for a regulatory
          pathway&rdquo; are different claims, and the conflict-of-interest
          pattern in this vote is hard to look past. I think the honest position
          is that this was a political outcome as much as a scientific one, and
          that it will get litigated in the rulemaking phase.
        </p>
      </section>

      {/* Upcoming */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-navy">
          What is scheduled next: February 2027
        </h2>
        <p className="mt-4 leading-relaxed text-navy/70">
          FDA has said it will hold another advisory committee meeting{" "}
          <strong className="text-navy">before the end of February 2027</strong>.
          The specific date has not been announced. Five more bulk substances are
          on that agenda:
        </p>
        <ul className="mt-5 space-y-2">
          {upcoming.map((u) => (
            <li
              key={u.peptide}
              className="flex items-start gap-3 text-sm text-navy/70"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>
                <strong className="text-navy">
                  {u.href ? (
                    <Link
                      href={u.href}
                      className="text-accent-dark underline underline-offset-2 hover:text-accent"
                    >
                      {u.peptide}
                    </Link>
                  ) : (
                    u.peptide
                  )}
                </strong>{" "}
                — {u.note}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 leading-relaxed text-navy/70">
          The GHK-Cu situation is worth flagging separately, because it is the
          one substance in this whole process that has quietly moved further than
          any of the July peptides:{" "}
          <strong className="text-navy">
            GHK-Cu has been recategorized to Category 1
          </strong>
          . Of the twelve peptides removed from Category 2, it is the only one to
          get that treatment so far. That is a more favorable posture than
          BPC-157 currently holds, despite BPC-157 getting all of the headlines.
        </p>
      </section>

      {/* Bottom line */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-navy">My honest read</h2>
        <p className="mt-4 leading-relaxed text-navy/70">
          July 2026 was the most consequential two days in peptide regulation in
          a decade, and almost everything written about it since has been wrong
          in the same direction.
        </p>
        <p className="mt-4 leading-relaxed text-navy/70">
          What actually happened is that an advisory committee, over the
          objection of the agency&apos;s own scientists and with a membership
          heavily populated by people with financial interests in the outcome,
          recommended six peptides for a compounding pathway that will take one
          to two years to build and may never get built. That is a real story. It
          is a signal that the regulatory posture toward this category is
          softening, and if you have been following peptides for a while, that is
          a shift worth registering.
        </p>
        <p className="mt-4 leading-relaxed text-navy/70">
          It is also not the story being sold. Nothing is approved. Nothing is
          legal that was not legal in June. And the pathway, if it opens, opens
          toward pharmacists and prescriptions — not toward the vial in a
          research-chemical checkout cart. Anyone telling you the FDA just
          greenlit BPC-157 is either confused or counting on you being confused.
        </p>
        <p className="mt-4 leading-relaxed text-navy/70">
          This is a story worth tracking, and I will keep this page current as it
          moves. The next real checkpoints are whatever FDA does with the
          recommendations, and the February 2027 meeting.
        </p>
      </section>

      <EmailSignup variant="inline" source="article-fda-peptide-status" />

      {/* Related */}
      <section className="mt-12 rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-lg font-semibold text-navy">Related reading</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {[
            ["/peptides/bpc-157", "BPC-157: What the Research Actually Shows"],
            ["/peptides/tb-500", "TB-500: What the Research Actually Shows"],
            ["/peptides/semax", "Semax: What the Research Actually Shows"],
            ["/peptide-coa-explained", "How to Verify a Peptide COA"],
            ["/how-to-identify-fake-peptides", "How to Identify Fake Peptides"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className="text-accent-dark underline underline-offset-2 hover:text-accent"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-t border-gray-200 pt-6">
        <p className="text-xs leading-relaxed text-navy/50">
          <strong>Disclaimer:</strong> This page is informational and not medical
          or legal advice. Biohacking Unlocked is not a medical resource. None of
          the peptides discussed on this page are approved by the FDA for any
          indication, and research-use products are commonly labeled &ldquo;for
          research purposes only / not for human consumption.&rdquo; Regulatory
          status changes; this page reflects the public record as of August 2026.
          Anyone considering peptides should talk with a qualified healthcare
          provider.
        </p>
      </section>
    </article>
  );
}
