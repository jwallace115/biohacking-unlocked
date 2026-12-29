import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["BPC-157 and TB-500: The Evidence on the Combination", "Reliable controlled human evidence for the combination was not identified.", "/peptides/wolverine-stack", [["Why the separate studies do not answer the question", "The small BPC-157 pilot was not a controlled outcomes study. Research on full-length thymosin beta-4 does not establish the effects of the TB-500 fragment. Neither shows that the combination is effective or safe. Advisory committee discussion is not approval."], ["What combination evidence exists?", "A 2021 retrospective knee-pain report included four people in its combination subgroup of 16. It described thymosin beta-4 rather than confirmed TB-500 fragment and did not have a randomized comparator. It cannot establish that stacking improves outcomes."], ["December 2026 regulatory update", "BPC-157 acetate and TB-500 acetate appear separately in the limited HHS enforcement-discretion policy under conditions for state-licensed pharmacies. The policy specifically limits covered products to a single listed active ingredient. It is not approval or evidence for the combination."]], [["BPC pilot", "https://pubmed.ncbi.nlm.nih.gov/40131143/"], ["FDA TB-500 briefing", "https://www.fda.gov/media/193349/download"], ["Advisory committee scope", "https://www.fda.gov/advisory-committees/advisory-committee-calendar/july-23-24-2026-meeting-pharmacy-compounding-advisory-committee-07232026"], ["Retrospective knee-pain report", "https://pubmed.ncbi.nlm.nih.gov/34324435/"], ["HHS final policy", "https://www.hhs.gov/sites/default/files/hhs-enforcement-discretion-policy-regarding-503a-compounding-pharmacies-peptide-drug-substances.pdf"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
