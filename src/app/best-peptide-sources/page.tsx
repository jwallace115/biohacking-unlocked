import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Research Peptide Vendor Claims: What the Evidence Shows", "Biohacking Unlocked has paused its rankings and purchase recommendations for research-use peptide sellers.", "/best-peptide-sources", [["A certificate is not a clinical finding", "A third-party test describes a particular sample and test. It does not establish that a seller’s inventory is safe, effective or approved for use in people. An FDA advisory meeting discusses a regulatory question; it does not approve a seller or product."]], [["FDA advisory committee materials", "https://www.fda.gov/advisory-committees/advisory-committee-calendar/july-23-24-2026-meeting-pharmacy-compounding-advisory-committee-07232026"], ["FDA compounding questions", "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
