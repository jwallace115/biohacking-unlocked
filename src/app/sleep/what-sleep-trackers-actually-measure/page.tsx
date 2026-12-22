import type { Metadata } from "next";
import EvidenceArticle from "@/components/EvidenceArticle";

const [title, intro, path, sections, sources, nextPath, nextTitle, correction] = ["What Sleep Trackers Actually Measure", "Most wrist- and ring-based trackers estimate sleep from movement and optical pulse signals. They are useful for trends, but are not the same as an overnight sleep study.", "/sleep/what-sleep-trackers-actually-measure", [["What a sleep lab measures", "Polysomnography records brain activity and other signals, including eye movement and muscle activity. Consumer watches and rings usually infer sleep stages from patterns in signals they can measure. Their estimates are not direct readings of the brain."], ["What the six-device study actually found", "Schyvens and colleagues compared six devices against polysomnography in a single-night study of 62 adults. Not everyone wore every device; 20 wore the Apple Watch Series 8. Devices were generally better at detecting sleep than wakefulness. The Apple Watch Series 8 had a kappa agreement score of 0.53 for sleep stages in this study, not a percentage accuracy figure or a ranking of today’s devices."], ["What to do with the numbers", "Look first at when you sleep and the approximate duration over several nights. Compare the trend to your schedule and how you feel. Treat single-night stage estimates and HRV scores as context, not grades; HRV patterns depend on the specific measure."], ["If the score adds stress", "A 2017 three-patient report described people preoccupied with improving tracker scores. It did not establish how common that is or prove that trackers cause insomnia. If the device is making sleep feel like a test, you do not have to follow a score. A wearable does not replace clinical evaluation for a sleep problem."]], [["Schyvens et al., 2025 validation study", "https://pubmed.ncbi.nlm.nih.gov/40303381/"], ["Chinoy et al., seven-device study", "https://pubmed.ncbi.nlm.nih.gov/33378539/"], ["HRV across sleep stages", "https://pubmed.ncbi.nlm.nih.gov/11903855/"], ["Orthosomnia case series", "https://pubmed.ncbi.nlm.nih.gov/27855740/"]], "/sleep/which-sleep-metrics-matter", "Read next: Which sleep metrics matter?", "This guide was revised to correct source attributions and distinguish what the studies measured from what they cannot conclude."] as const;

export const metadata: Metadata = {
  title,
  description: intro,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description: intro, url: path },
};

export default function Page() {
  return <EvidenceArticle {...{ title, intro, path, sections, sources, nextPath, nextTitle, correction }} />;
}
