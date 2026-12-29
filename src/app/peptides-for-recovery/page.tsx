import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Peptides for Recovery: What the Evidence Can Say", "Reliable human evidence does not establish that BPC-157, TB-500 or their combination heals sports injuries.", "/peptides-for-recovery", [["Why the research does not settle the question", "TB-500 here refers to a short fragment, not the full-length thymosin beta-4 studied elsewhere. FDA did not find human exposure data for the fragment in its briefing. Animal results do not establish human recovery benefits or safety."], ["What recent research adds", "The 2026 rat Achilles repair comparison did not find a consistent advantage for the combined treatment. A larger analysis of human clinical notes describes documented BPC-157 use and self-reported outcomes, but cannot determine efficacy because response information was often missing and concurrent care was common. Neither study establishes human sports-injury healing. Controlled research is still needed."]], [["FDA fragment briefing", "https://www.fda.gov/media/193349/download"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"], ["Rat Achilles study", "https://pubmed.ncbi.nlm.nih.gov/42542926/"], ["Clinical-note study", "https://pubmed.ncbi.nlm.nih.gov/43122278/"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
