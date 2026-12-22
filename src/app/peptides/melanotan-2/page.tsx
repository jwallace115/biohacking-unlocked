import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Melanotan II: Evidence, Identity and Safety", "Melanotan II and bremelanotide (PT-141) are different drugs.", "/peptides/melanotan-2", [["Evidence is limited", "A very small early human study does not establish safety or support cosmetic use. Australia’s regulator found inconsistency in tested tanning products. Case reports can flag possible hazards but do not establish that Melanotan II caused a particular outcome."], ["Do not transfer another drug’s approval", "FDA’s Vyleesi label applies to bremelanotide for its specific indication, not to Melanotan II."]], [["Early human study", "https://pubmed.ncbi.nlm.nih.gov/8637402/"], ["TGA product warning", "https://www.tga.gov.au/safety/safety-monitoring-and-information/safety-alerts/melanotan-ii-tanning-peptide-products-found-be-inconsistently-dosed"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"], ["FDA Vyleesi label", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210557s005lbl.pdf"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
