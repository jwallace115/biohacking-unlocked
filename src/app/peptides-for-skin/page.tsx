import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Copper Peptides and Skin: What Has Been Studied", "Topical studies are limited and cannot establish injectable effects or safety.", "/peptides-for-skin", [["A small topical study", "Thirteen people completed a randomized study after laser resurfacing. Researchers did not find an objective added benefit on wrinkle or skin-quality measures, although participants reported greater satisfaction. The finding does not establish injectable GHK-Cu or BPC-157 as a skin treatment."], ["What a broader review adds", "A 2026 systematic review of GHK-Cu for aesthetic applications included 18 preclinical studies and only two randomized clinical trials. The review described possible topical benefits but emphasized varied methods and little high-quality clinical evidence. Those findings do not support applying the same claims to injected products or to all formulations."]], [["Post-laser study", "https://pubmed.ncbi.nlm.nih.gov/16847171/"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"], ["GHK-Cu aesthetic systematic review", "https://pubmed.ncbi.nlm.nih.gov/42619529/"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
