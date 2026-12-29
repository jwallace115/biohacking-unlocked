import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["GHK-Cu: Topical Evidence and Its Limits", "Small studies of topical copper peptides do not establish clinical benefit or safety for injectable products.", "/peptides/ghk-cu", [["What earlier studies measured", "A 1998 study looked at biopsy findings in normal skin. It did not establish a percentage increase in firmness or clinical improvement in photoaged skin. A separate small post-laser trial did not find an objective added benefit on the skin-quality outcomes measured."], ["Why the route matters", "FDA’s interim Category 1 listing is specific to the non-injectable nomination. FDA identifies safety concerns and limited human data for injectable GHK-Cu. Neither fact establishes approval."], ["February 2027 advisory meeting", "FDA published notice of a February 17–18 advisory meeting on nominated bulk substances, including GHK-Cu for several proposed uses. No approval or efficacy follows from a nomination. GHK-Cu is not on the December 23 HHS limited enforcement-discretion list."]], [["Normal skin study", "https://scholars.mssm.edu/en/publications/effects-of-topical-creams-containing-vitamin-c-a-copper-binding-p-2/"], ["Post-laser study", "https://pubmed.ncbi.nlm.nih.gov/16847171/"], ["FDA interim categories", "https://www.fda.gov/media/94155/download"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"], ["FDA advisory meeting notice", "https://www.govinfo.gov/content/pkg/FR-2026-12-28/html/2026-26316.htm"], ["HHS final policy", "https://www.hhs.gov/sites/default/files/hhs-enforcement-discretion-policy-regarding-503a-compounding-pharmacies-peptide-drug-substances.pdf"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
