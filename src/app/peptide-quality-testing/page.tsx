import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["What Peptide Quality Tests Actually Measure", "Purity, identity, amount and sterility are not interchangeable findings.", "/peptide-quality-testing", [["What a number does not tell you", "Chromatography separates substances; mass spectrometry can help identify them. A purity percentage is not, by itself, a determination of labeled amount, sterility or human safety. Acceptance criteria depend on the particular product and validated test, not a universal research or pharmaceutical grade cutoff."]], [["FDA Q6A specifications", "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q6a-specifications-test-procedures-and-acceptance-criteria-new-drug-substances-and-new-drug-products"], ["FDA Q6B specifications", "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q6b-specifications-test-procedures-and-acceptance-criteria-biotechnologicalbiological-products"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
