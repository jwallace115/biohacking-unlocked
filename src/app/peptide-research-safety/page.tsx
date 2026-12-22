import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Unapproved Peptides: What to Know About Safety", "A product labeled research use only is not a substitute for an approved medication.", "/peptide-research-safety", [["Appearance is not proof of safety", "A clear-looking sample or a test report cannot establish that an individual product is correctly labeled, sterile or safe for people."], ["If you are concerned about an exposure", "In the U.S., call Poison Control at 1-800-222-1222 for guidance or 911 for a medical emergency. For used sharps, follow local disposal guidance. Acceptance and fees vary."]], [["FDA unapproved drug alert", "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss"], ["U.S. Poison Control", "https://www.poison.org/"], ["FDA sharps disposal", "https://www.fda.gov/medical-devices/safely-using-sharps-needles-and-syringes-home-work-and-travel/best-way-get-rid-used-needles-and-other-sharps"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
