import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Peptides for Recovery: What the Evidence Can Say", "Reliable human evidence does not establish that BPC-157, TB-500 or their combination heals sports injuries.", "/peptides-for-recovery", [["Why the research does not settle the question", "TB-500 here refers to a short fragment, not the full-length thymosin beta-4 studied elsewhere. FDA did not find human exposure data for the fragment in its briefing. Animal results do not establish human recovery benefits or safety."]], [["FDA fragment briefing", "https://www.fda.gov/media/193349/download"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
