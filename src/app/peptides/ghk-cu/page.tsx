import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["GHK-Cu: Topical Evidence and Its Limits", "Small studies of topical copper peptides do not establish clinical benefit or safety for injectable products.", "/peptides/ghk-cu", [["What earlier studies measured", "A 1998 study looked at biopsy findings in normal skin. It did not establish a percentage increase in firmness or clinical improvement in photoaged skin. A separate small post-laser trial did not find an objective added benefit on the skin-quality outcomes measured."], ["Why the route matters", "FDA’s interim Category 1 listing is specific to the non-injectable nomination. FDA identifies safety concerns and limited human data for injectable GHK-Cu. Neither fact establishes approval."]], [["Normal skin study", "https://scholars.mssm.edu/en/publications/effects-of-topical-creams-containing-vitamin-c-a-copper-binding-p-2/"], ["Post-laser study", "https://pubmed.ncbi.nlm.nih.gov/16847171/"], ["FDA interim categories", "https://www.fda.gov/media/94155/download"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
