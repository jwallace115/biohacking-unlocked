import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Peptides and Sleep: Separating Hormone Effects From Sleep Outcomes", "The cited CJC-1295 and ipamorelin studies do not establish better sleep.", "/peptides-for-sleep", [["What the trials measured", "The CJC-1295 study measured hormones. A randomized ipamorelin study evaluated postoperative bowel function. Neither measured meaningful sleep improvement or showed that the combination improves overnight recovery. Vivid dreams do not validate a deep-sleep claim."]], [["Human CJC study", "https://pubmed.ncbi.nlm.nih.gov/16352683/"], ["Postoperative study", "https://pubmed.ncbi.nlm.nih.gov/25331030/"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
