import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Research-Use Labels and Misleading Product Claims", "A research-only label is not proof that a product is safe, effective or approved for people.", "/how-to-identify-fake-peptides", [["What enforcement records show", "FDA looks at evidence of intended use, not just the form or disclaimer on a package. DOJ records December 2025 guilty pleas and July 2026 sentencing in the Paradigm Peptides matter. That case does not determine the status of another product based on dosage form."], ["A real example of mislabeling", "Australian researchers analyzed three products submitted as retatrutide in 2026. The measured amounts ranged from about half to almost twice the amounts on their labels, even though the expected peptide was detected. This small convenience sample cannot estimate how common mislabeling is, identify the quality of other products or establish sterility."]], [["FDA intended-use example", "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/gram-peptides-721806-03312026"], ["DOJ case record", "https://www.justice.gov/usao-ndin/united-states-v-matthew-kawa"], ["Australian analytical report", "https://doi.org/10.1111/dar.70231"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
