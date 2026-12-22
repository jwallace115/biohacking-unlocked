import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["What Are Peptides?", "Peptides are chains of amino acids joined by peptide bonds.", "/peptides/what-are-peptides", [["The label is not a safety claim", "Peptides can occur naturally or be made for research or medicine. There is no universal hard 50-amino-acid cutoff. Chain length does not establish absorption, effectiveness or safety. A compound that stimulates the release of a hormone is not interchangeable with the hormone itself."]], [["IUPAC definition", "https://goldbook.iupac.org/terms/view/P04479"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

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
