import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Melanotan II: Evidence, Identity and Safety", "Melanotan II and bremelanotide (PT-141) are different drugs.", "/peptides/melanotan-2", [["Evidence is limited", "A very small early human study does not establish safety or support cosmetic use. Australia’s regulator found inconsistency in tested tanning products. Case reports can flag possible hazards but do not establish that Melanotan II caused a particular outcome."], ["Do not transfer another drug’s approval", "FDA’s Vyleesi label applies to bremelanotide for its specific indication, not to Melanotan II."], ["A newer safety signal", "A 2026 case report described unusual oral mucosal pigmentation in a person who reported use of Melanotan II. Gum pigmentation remained at three-month follow-up although it had diminished. One report cannot determine event frequency or conclusively identify the cause."], ["February 2027 advisory review", "FDA has scheduled a pharmacy-compounding advisory committee discussion of Melanotan II for February 2027. A nomination and review are not approval, and do not establish safety or cosmetic benefit."]], [["Early human study", "https://pubmed.ncbi.nlm.nih.gov/8637402/"], ["TGA product warning", "https://www.tga.gov.au/safety/safety-monitoring-and-information/safety-alerts/melanotan-ii-tanning-peptide-products-found-be-inconsistently-dosed"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"], ["FDA Vyleesi label", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210557s005lbl.pdf"], ["Oral pigmentation case report", "https://pubmed.ncbi.nlm.nih.gov/41752902/"], ["FDA advisory notice", "https://www.govinfo.gov/content/pkg/FR-2026-12-28/html/2026-26316.htm"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
