import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Retatrutide: Phase 3 Evidence and FDA Status", "Retatrutide remains investigational. It is not FDA-approved, and FDA says it cannot be used in compounding under federal law.", "/peptides/retatrutide", [["What changed since Phase 2", "A peer-reviewed Phase 3 study is now available. The original Phase 2 results are historical, and study outcomes apply to the enrolled population, not to products sold online. Separate the peer-reviewed study from sponsor-released topline results."], ["What FDA warns about", "FDA has reported adverse-event reports, including reports of death, involving marketed retatrutide products. These reports do not by themselves establish cause. Products marketed outside the studied setting should not be treated as equivalent to the trial drug."]], [["Phase 3 TRIUMPH-1 publication", "https://www.nejm.org/doi/abs/10.1056/NEJMoa2604169"], ["FDA alert", "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
