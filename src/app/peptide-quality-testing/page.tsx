import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["What Peptide Quality Tests Actually Measure", "Purity, identity, amount and sterility are not interchangeable findings.", "/peptide-quality-testing", [["What a number does not tell you", "Chromatography separates substances; mass spectrometry can help identify them. A purity percentage is not, by itself, a determination of labeled amount, sterility or human safety. Acceptance criteria depend on the particular product and validated test, not a universal research or pharmaceutical grade cutoff."], ["A published example of why amount matters", "Australian researchers analyzed three products submitted as retatrutide in 2026. The measured amounts ranged from about half to almost twice the amounts on their labels, even though the expected peptide was detected. This small convenience sample cannot estimate how common mislabeling is, identify the quality of other products or establish sterility."]], [["FDA Q6A specifications", "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q6a-specifications-test-procedures-and-acceptance-criteria-new-drug-substances-and-new-drug-products"], ["FDA Q6B specifications", "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q6b-specifications-test-procedures-and-acceptance-criteria-biotechnologicalbiological-products"], ["Australian analytical report", "https://doi.org/10.1111/dar.70231"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
