import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Sermorelin: What Historical FDA Approval Means", "A historical approval does not establish that current compounded products are FDA-approved.", "/peptides/sermorelin", [["What FDA determined", "FDA historically approved Geref formulations. The approvals were withdrawn at the manufacturer’s request in 2009. FDA later determined they were not withdrawn for reasons of safety or effectiveness. That determination is not evidence for the manufacturer’s exact commercial reasons."], ["What does not follow", "The historical action does not approve a current compounded product or establish benefits for anti-aging."]], [["FDA determination", "https://www.govinfo.gov/content/pkg/FR-2013-03-04/html/2013-04827.htm"], ["FDA compounding questions", "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
