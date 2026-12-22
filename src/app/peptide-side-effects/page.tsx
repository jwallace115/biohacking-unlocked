import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Peptide Side Effects: Why the Exact Drug Matters", "There is no single side-effect profile for all peptides.", "/peptide-side-effects", [["Do not confuse these drugs", "Melanotan II is not PT-141. PT-141 is bremelanotide, the active ingredient in Vyleesi, which has its own FDA label and approved indication. FDA cites serious case reports for Melanotan II. A case report cannot tell us how often an event occurs or prove its cause."], ["Do not transfer an approved drug’s warning to another compound", "For example, the Wegovy boxed warning describes thyroid C-cell tumors in rodents, notes that relevance to humans is unknown, and lists specific contraindications. Its label does not establish the risk profile of another product. If you have concerning symptoms following exposure, seek medical advice and identify the product."]], [["FDA Vyleesi label", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210557s005lbl.pdf"], ["FDA Wegovy label", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/215256s026lbl.pdf"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
