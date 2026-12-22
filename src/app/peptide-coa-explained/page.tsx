import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["What a Certificate of Analysis Can and Cannot Show", "A certificate records results for a tested sample. It does not establish that a product is safe for people.", "/peptide-coa-explained", [["Different questions need different evidence", "Identity, amount, impurities and sterility are separate. A certificate may document one and tell you nothing about another. The report does not establish the origin or contents of a different vial, a validated expiry date, or drug approval. There is no universal age cutoff for every report."]], [["FDA component controls", "https://www.fda.gov/drugs/guidances-drugs/questions-and-answers-current-good-manufacturing-practice-requirements-control-components-and-drug"], ["FDA expiration and stability", "https://www.fda.gov/drugs/pharmaceutical-quality-resources/expiration-dates-questions-and-answers"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
