import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["How Peptides Can Affect Cell Signaling", "A receptor effect is not proof of a clinical benefit.", "/peptides/how-peptides-work", [["From mechanism to outcomes", "Some peptides bind receptors and change cell signals; others work differently. A compound’s structure and formulation affect what it does. A hormone change or laboratory result is an intermediate finding, not by itself proof that an intervention treats a condition or improves an outcome."]], [["Example of a human study that measured biomarkers", "https://pubmed.ncbi.nlm.nih.gov/16352683/"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
