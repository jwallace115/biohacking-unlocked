import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Selank: Limits of the Human Evidence", "The study previously described as human research actually used rats.", "/peptides/selank", [["What human research exists", "A separate 2008 study reported results in 62 patients with specified anxiety-related diagnoses. Its findings do not establish better focus or cognition in healthy adults or long-term safety. The animal study cannot answer those questions either."]], [["Rat study", "https://pubmed.ncbi.nlm.nih.gov/14552529/"], ["Human comparator study", "https://pubmed.ncbi.nlm.nih.gov/18454096/"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
