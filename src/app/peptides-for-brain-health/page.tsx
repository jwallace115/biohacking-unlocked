import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Selank, Semax and Brain Health: Limits of the Evidence", "Studies of anxiety or acute stroke do not establish cognitive enhancement in healthy adults.", "/peptides-for-brain-health", [["What the available studies do not show", "Small older studies examined specific patient populations. They do not establish which substance is better, what combining them does, or whether long-term use is safe for healthy people."]], [["Selank anxiety comparator", "https://pubmed.ncbi.nlm.nih.gov/18454096/"], ["Semax stroke study", "https://pubmed.ncbi.nlm.nih.gov/11517472/"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
