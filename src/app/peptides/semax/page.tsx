import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Semax: Tell the Animal Studies From the Clinical Studies", "A recent paper in a mouse model of Alzheimer’s disease was not a human clinical trial or review.", "/peptides/semax", [["The older clinical literature had a different question", "A 1997 study reported 30 treated patients and 80 controls in an acute stroke setting. That setting and those outcomes do not establish cognitive gains or reliable safety for healthy adults."], ["December 2026 regulatory update", "The limited HHS enforcement-discretion policy lists a specified form of Semax under conditions for state-licensed pharmacies. It does not establish cognitive benefit, safety, FDA approval or final bulks-list inclusion."]], [["Primary mouse study", "https://pubmed.ncbi.nlm.nih.gov/41479572/"], ["Human stroke study", "https://pubmed.ncbi.nlm.nih.gov/11517472/"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"], ["HHS final policy", "https://www.hhs.gov/sites/default/files/hhs-enforcement-discretion-policy-regarding-503a-compounding-pharmacies-peptide-drug-substances.pdf"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
