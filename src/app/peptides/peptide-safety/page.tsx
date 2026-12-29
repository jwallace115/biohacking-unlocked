import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Peptide Safety: Approved and Unapproved Products", "The safety evidence depends on the specific product, indication and formulation.", "/peptides/peptide-safety", [["What a label cannot establish", "An approved drug has safety information for its specific product and uses. Unapproved products lack the same premarket review. An analytical report or a research-use label is not evidence of clinical safety. FDA has identified risks such as impurities and immune reactions for some compounds."], ["If you are worried about an exposure", "Contact a clinician or U.S. Poison Control at 1-800-222-1222. For a medical emergency, call 911. Tell the clinician or poison specialist what product was involved."], ["What the December HHS policy does not demonstrate", "The final, limited policy sets safeguards for certain compounded products. The products are not FDA-approved, and inclusion does not establish clinical safety or effectiveness."]], [["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"], ["U.S. Poison Control", "https://www.poison.org/"], ["HHS final policy", "https://www.hhs.gov/sites/default/files/hhs-enforcement-discretion-policy-regarding-503a-compounding-pharmacies-peptide-drug-substances.pdf"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
