import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["BPC-157: What the Human Research Shows", "The human evidence is too limited to establish benefit or safety.", "/peptides/bpc-157", [["What was actually studied", "A 2025 pilot included one man and one woman, both of whom had received BPC-157 before. A two-person uncontrolled study does not establish benefit or general safety. An earlier registered study has unknown status and no posted results."], ["What remains unproven", "Animal studies are not proof that BPC-157 heals tendons, ligaments, or gastrointestinal disease in people. The FDA briefing describes other preliminary data and their limits."]], [["Two-person pilot", "https://pubmed.ncbi.nlm.nih.gov/40131143/"], ["Earlier study registry", "https://clinicaltrials.gov/study/NCT02637284"], ["FDA briefing", "https://www.fda.gov/media/193343/download#page=27"]], "/peptides", "Browse the peptide research library", "This guide was revised to clarify what the evidence can establish. It does not provide purchase or self-use instructions."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
