import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Semax: Tell the Animal Studies From the Clinical Studies", "A recent paper in a mouse model of Alzheimer’s disease was not a human clinical trial or review.", "/peptides/semax", [["The older clinical literature had a different question", "A 1997 study reported 30 treated patients and 80 controls in an acute stroke setting. That setting and those outcomes do not establish cognitive gains or reliable safety for healthy adults."]], [["Primary mouse study", "https://pubmed.ncbi.nlm.nih.gov/41479572/"], ["Human stroke study", "https://pubmed.ncbi.nlm.nih.gov/11517472/"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
