import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["FDA Peptide Status: What Has Changed", "Drug approval, compounding eligibility and advisory committee votes are three different things.", "/fda-peptide-status", [["December 15, 2026: proposed rule", "FDA proposed not adding five reviewed forms of CJC-1295 or either reviewed form of ipamorelin to the Section 503A Bulks List. The proposal is not a final rule. It does not approve any of these drugs."], ["July advisory meeting", "The July 23–24 advisory committee discussed specific substances and proposed uses. Its recommendations were nonbinding. The FDA briefing for BPC-157 describes a small ulcerative colitis study reported only as a meeting abstract. This does not establish effectiveness or support athletic recovery claims."], ["GHK-Cu depends on the route", "FDA’s interim Category 1 list applies to the non-injectable nomination. It is not an approval and does not cover injectable GHK-Cu. FDA flags potential safety issues and limited human data for injectable GHK-Cu."], ["Retatrutide", "It is investigational. FDA states that retatrutide cannot be used in compounding under federal law."], ["What Section 503A actually covers", "FDA lists more than one statutory route for a bulk ingredient, where applicable: a USP/NF monograph, being a component of an FDA-approved drug, or inclusion on the 503A Bulks List. FDA’s interim enforcement policy is separate. Check the substance, formulation, and current FDA record rather than inferring status from the advisory vote."]], [["Federal Register proposed rule", "https://www.govinfo.gov/content/pkg/FR-2026-12-15/html/2026-25439.htm"], ["FDA advisory committee materials", "https://www.fda.gov/advisory-committees/advisory-committee-calendar/july-23-24-2026-meeting-pharmacy-compounding-advisory-committee-07232026"], ["FDA BPC-157 briefing", "https://www.fda.gov/media/193343/download#page=27"], ["FDA interim categories", "https://www.fda.gov/media/94155/download"], ["FDA 503A bulk substances", "https://www.fda.gov/drugs/human-drug-compounding/bulk-drug-substances-used-compounding-under-section-503a-fdc-act"], ["FDA retatrutide statement", "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
