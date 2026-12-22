import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Ipamorelin: What the Animal and Human Studies Show", "The often-cited 1998 selectivity study was done in animal and cell models, not human volunteers.", "/peptides/ipamorelin", [["Separate the studies", "A different 1999 study in 40 healthy men examined pharmacology and hormone response. It did not establish clinical benefits or long-term safety. A randomized trial in postoperative ileus did not meet its primary efficacy outcome and does not support fitness or recovery claims."], ["Regulatory status", "FDA’s December 2026 proposed rule would not add the two reviewed forms to the 503A Bulks List. It is not final."]], [["1998 animal and cell study", "https://pubmed.ncbi.nlm.nih.gov/9849822/"], ["1999 human pharmacology study", "https://pubmed.ncbi.nlm.nih.gov/10496658/"], ["Postoperative ileus trial", "https://pubmed.ncbi.nlm.nih.gov/25331030/"], ["FDA proposed rule", "https://www.govinfo.gov/content/pkg/FR-2026-12-15/html/2026-25439.htm"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
