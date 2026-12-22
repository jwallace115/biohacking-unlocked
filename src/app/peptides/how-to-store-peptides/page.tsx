import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Why Peptide Storage Rules Depend on the Product", "A single chart cannot establish expiration or safe storage for different products.", "/peptides/how-to-store-peptides", [["Use product-specific information", "For an approved prescription, follow the specific product label and ask a pharmacist if there was a storage problem. A vendor certificate or an unchanged appearance does not establish a usable shelf life or suitability of research-labeled products."]], [["FDA expiration and stability", "https://www.fda.gov/drugs/pharmaceutical-quality-resources/expiration-dates-questions-and-answers"], ["FDA compounding questions", "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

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
