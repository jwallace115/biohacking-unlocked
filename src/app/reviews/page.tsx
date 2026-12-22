import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Peptide Vendor Reviews: Editorial Update", "Previous vendor recommendations have been withdrawn while we review the evidence.", "/reviews", [["What we can verify", "We do not have enough independent records to establish the quality of every batch a seller offers. Vendor statements and customer anecdotes are not proof of laboratory findings, safety or regulatory status."]], [["FDA compounding questions", "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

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
