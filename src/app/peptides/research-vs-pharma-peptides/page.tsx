import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Research-Labeled, Compounded and FDA-Approved Products", "These categories are not interchangeable.", "/peptides/research-vs-pharma-peptides", [["Approval is specific", "A grade label is not an FDA approval. Compounded drugs are not FDA-approved and are governed by separate requirements. When evaluating intended use, FDA can consider how sellers market a product as well as the label."], ["For tested athletes", "Anti-doping rules are separate from FDA status. A compound’s absence by name does not mean it is allowed. Check the current rules for your sport."], ["What the December HHS policy changes", "The final limited enforcement-discretion policy covers specified single-ingredient compounded products meeting conditions for state-licensed pharmacies while rulemaking is pending. It does not confer FDA approval, demonstrate clinical effects, or make research-labeled products equivalent to prescription medicines."]], [["FDA compounding questions", "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers"], ["FDA example of intended-use analysis", "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/gram-peptides-721806-03312026"], ["WADA prohibited list", "https://www.wada-ama.org/en/prohibited-list"], ["HHS final policy", "https://www.hhs.gov/sites/default/files/hhs-enforcement-discretion-policy-regarding-503a-compounding-pharmacies-peptide-drug-substances.pdf"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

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
