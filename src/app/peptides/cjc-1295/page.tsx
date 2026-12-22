import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["CJC-1295: Hormone Studies and FDA Status", "A small human study measured hormone levels, not clinical benefits such as better sleep, strength or recovery.", "/peptides/cjc-1295", [["What the study can tell us", "The study tested a specific long-acting form of CJC-1295 and measured growth hormone and IGF-1. It did not establish improvements in body composition, sleep, recovery or aging."], ["Regulatory status", "On December 15, 2026, FDA proposed not adding five reviewed forms to the Section 503A Bulks List. This is a proposed rule, not an approval or a final agency action."]], [["Human biomarker study", "https://pubmed.ncbi.nlm.nih.gov/16352683/"], ["FDA proposed rule", "https://www.govinfo.gov/content/pkg/FR-2026-12-15/html/2026-25439.htm"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
