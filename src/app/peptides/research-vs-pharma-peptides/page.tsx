import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Research-Labeled, Compounded and FDA-Approved Products", "These categories are not interchangeable.", "/peptides/research-vs-pharma-peptides", [["Approval is specific", "A grade label is not an FDA approval. Compounded drugs are not FDA-approved and are governed by separate requirements. When evaluating intended use, FDA can consider how sellers market a product as well as the label."], ["For tested athletes", "Anti-doping rules are separate from FDA status. A compound’s absence by name does not mean it is allowed. Check the current rules for your sport."]], [["FDA compounding questions", "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers"], ["FDA example of intended-use analysis", "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/gram-peptides-721806-03312026"], ["WADA prohibited list", "https://www.wada-ama.org/en/prohibited-list"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
