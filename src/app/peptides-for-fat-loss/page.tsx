import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Peptides and Fat Loss: What Hormone Studies Do Not Prove", "CJC-1295 and ipamorelin data are not evidence of safe or effective weight loss.", "/peptides-for-fat-loss", [["A hormone change is not weight loss", "A human study of a long-acting CJC-1295 formulation measured growth hormone and IGF-1. It did not establish a change in body weight or body composition, or that adding ipamorelin is effective or safe. FDA identifies significant safety concerns for these substances. Approved drugs have their own evidence and labels."], ["A different category of evidence", "In December 2026 FDA approved a specific combination of semaglutide and cagrilintide for long-term weight management in eligible adults. Comparative human trials support that product for its labeled indication. Retatrutide also has substantial phase 3 research in defined populations, but remains investigational. Neither development establishes weight-loss benefits from CJC-1295, ipamorelin or arbitrary blends."]], [["Human CJC study", "https://pubmed.ncbi.nlm.nih.gov/16352683/"], ["FDA safety assessment", "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"], ["FDA unapproved weight-loss drug alert", "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss"], ["FDA combination approval", "https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-new-fixed-dose-combination-therapy-weight-reduction-and-long-term-maintenance"], ["Retatrutide phase 3 obesity trial", "https://pubmed.ncbi.nlm.nih.gov/42814954/"], ["Retatrutide phase 3 obesity and diabetes trial", "https://pubmed.ncbi.nlm.nih.gov/42810372/"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path, modifiedTime: "2026-12-29" },
};

export default function Page() {
  return <EvidenceArticle reviewed="2026-12-29" {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
