import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["TB-500 and Thymosin Beta-4: Why the Difference Matters", "Studies of full-length thymosin beta-4 do not establish the safety or effectiveness of the TB-500 fragment.", "/peptides/tb-500", [["Do not combine the evidence", "TB-500 here refers to a fragment of thymosin beta-4. FDA did not identify human exposure data for the fragment in its review. Findings from a full-length compound cannot be transferred to it."], ["A withdrawn trial has no findings", "The registered RGN-352 heart-attack study was withdrawn before enrollment and produced no results. It is not evidence for TB-500."], ["December 2026 regulatory update", "HHS listed TB-500 acetate in its limited enforcement-discretion policy for qualifying state-licensed pharmacies. This does not establish clinical benefit, safety, FDA approval or final inclusion on the 503A Bulks List. The policy does not cover a multi-active-ingredient blend under its single-ingredient condition."]], [["FDA committee briefing", "https://www.fda.gov/media/193349/download"], ["Trial registry", "https://clinicaltrials.gov/study/NCT01311518"], ["Full-length thymosin beta-4 study", "https://pubmed.ncbi.nlm.nih.gov/23050815/"], ["HHS final policy", "https://www.hhs.gov/sites/default/files/hhs-enforcement-discretion-policy-regarding-503a-compounding-pharmacies-peptide-drug-substances.pdf"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
