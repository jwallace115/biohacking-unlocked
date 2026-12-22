import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Peptides and Fat Loss: What Hormone Studies Do Not Prove", "CJC-1295 and ipamorelin data are not evidence of safe or effective weight loss.", "/peptides-for-fat-loss", [["A hormone change is not weight loss", "A human study of a long-acting CJC-1295 formulation measured growth hormone and IGF-1. It did not establish a change in body weight or body composition, or that adding ipamorelin is effective or safe. FDA identifies significant safety concerns for these substances. Approved drugs have their own evidence and labels."]], [["Human CJC study", "https://pubmed.ncbi.nlm.nih.gov/16352683/"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"], ["FDA unapproved weight-loss drug alert", "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
