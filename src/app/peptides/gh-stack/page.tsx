import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["CJC-1295 and Ipamorelin: What Is Known About the Combination", "Reliable clinical evidence establishing combination benefits or safety was not identified.", "/peptides/gh-stack", [["The gap in the evidence", "A change in hormone levels after an individual compound is not evidence that combining two compounds improves health outcomes. In its December proposal, FDA notes that a proponent did not submit supporting literature or data for nominated combination uses. The proposal is not final."]], [["CJC biomarker study", "https://pubmed.ncbi.nlm.nih.gov/16352683/"], ["FDA December proposal", "https://www.govinfo.gov/content/pkg/FR-2026-12-15/html/2026-25439.htm"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
