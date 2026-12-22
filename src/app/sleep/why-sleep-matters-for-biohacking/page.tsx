import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["Why Sleep Matters for Alertness and Recovery", "Sleep affects performance, but the evidence is more specific than any one target or wearable score.", "/sleep/why-sleep-matters-for-biohacking", [["Short nights can add up", "In a controlled study, after 14 days with six hours in bed per night, some alertness and working-memory deficits were roughly comparable to one night without sleep. The comparison to two nights applies to the four-hour group on those tasks. Time in bed is not the same as time asleep."], ["Association is not a prescription", "Gu and colleagues analyzed 24,141 adults and found an association between reported sleep duration and mortality. It does not show that moving everyone to one sleep duration causes longer life."], ["Immune and metabolic research", "A viral-exposure study found 4.5 times the adjusted odds of a cold for adults averaging under five hours of sleep versus over seven hours. The estimate was imprecise (95% CI 1.08–18.69), and sleep duration was observed, not assigned. In a separate nine-person laboratory study, one night of partial sleep restriction reduced insulin sensitivity under controlled testing."], ["Brain clearance and shift schedules", "Mouse studies disagree about how sleep affects brain clearance, and human biomarker research does not establish dementia prevention. A small study in one low-call-volume fire department found improvements in insomnia and depression measures, not anxiety, fatigue or alcohol use. Its results should not be assumed to apply across departments."]], [["Van Dongen et al., controlled sleep restriction", "https://pubmed.ncbi.nlm.nih.gov/12683469/"], ["Gu et al., mortality association", "https://pubmed.ncbi.nlm.nih.gov/39011490/"], ["Prather et al., common cold study", "https://pubmed.ncbi.nlm.nih.gov/26118561/"], ["Donga et al., short sleep and insulin sensitivity", "https://pubmed.ncbi.nlm.nih.gov/20371664/"], ["Mouse clearance studies: Xie and colleagues", "https://pubmed.ncbi.nlm.nih.gov/24136970/"], ["Mouse clearance studies: Miao and colleagues", "https://www.nature.com/articles/s41593-024-01638-y"], ["Firefighter study", "https://www.mdpi.com/1660-4601/22/11/1678"]], "/sleep/what-sleep-trackers-actually-measure", "Read next: What sleep trackers actually measure", "This guide was revised to correct source attributions and distinguish what the studies measured from what they cannot conclude."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
