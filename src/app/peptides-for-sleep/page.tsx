import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Peptides and Sleep: Separating Hormone Effects From Sleep Outcomes", "The cited CJC-1295 and ipamorelin studies do not establish better sleep.", "/peptides-for-sleep", [["What the trials measured", "The CJC-1295 study measured hormones. A randomized ipamorelin study evaluated postoperative bowel function. Neither measured meaningful sleep improvement or showed that the combination improves overnight recovery. Vivid dreams do not validate a deep-sleep claim."], ["A different outcome: obstructive sleep apnea", "Two phase 3 studies nested within larger retatrutide trials enrolled adults with moderate-to-severe obstructive sleep apnea and elevated BMI, with or without type 2 diabetes. The investigational treatment reduced the apnea-hypopnea index, a measure of disordered breathing, more than placebo. These results are not measures of deeper or better sleep in healthy adults and do not support the CJC-1295/ipamorelin combination. Retatrutide is not FDA-approved."]], [["Human CJC study", "https://pubmed.ncbi.nlm.nih.gov/16352683/"], ["Postoperative study", "https://pubmed.ncbi.nlm.nih.gov/25331030/"], ["Retatrutide obstructive sleep apnea trials", "https://pubmed.ncbi.nlm.nih.gov/42904878/"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
