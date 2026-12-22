import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Copper Peptides and Skin: What Has Been Studied", "Topical studies are limited and cannot establish injectable effects or safety.", "/peptides-for-skin", [["A small topical study", "Thirteen people completed a randomized study after laser resurfacing. Researchers did not find an objective added benefit on wrinkle or skin-quality measures, although participants reported greater satisfaction. The finding does not establish injectable GHK-Cu or BPC-157 as a skin treatment."]], [["Post-laser study", "https://pubmed.ncbi.nlm.nih.gov/16847171/"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
