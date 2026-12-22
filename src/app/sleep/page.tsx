import type { Metadata } from "next";
import GuideLink from "@/components/GuideLink";

export const metadata: Metadata = {
  alternates: { canonical: "/sleep" },
  openGraph: {
    type: "website",
    url: "/sleep",
    title: "Sleep & Wearable Tracking Guides",
    description: "Understand what sleep trackers actually measure, which numbers are useful, and how Apple Watch and Oura compare.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sleep & Wearable Tracking Guides",
    description: "Understand what sleep trackers actually measure, which numbers are useful, and how Apple Watch and Oura compare.",
  },
  title: "Sleep & Wearable Tracking Guides",
  description:
    "Understand what sleep trackers actually measure, which numbers are useful, and how Apple Watch and Oura compare.",
};

const publishedArticles = [
  {
    title: "Why Is My HRV So Low?",
    href: "/sleep/why-is-my-hrv-so-low",
    desc: "Why your own baseline matters, and why devices may disagree.",
  },
  {
    title: "Why Am I Still Tired Despite a High Sleep Score?",
    href: "/sleep/tired-despite-high-sleep-score",
    desc: "What a high score counts, what it misses, and what to look for.",
  },
  {
    title: "Can You Catch Up on Sleep?",
    href: "/sleep/can-you-catch-up-on-sleep",
    desc: "What extra sleep can help with, and why it may not fully erase sleep debt.",
  },
  {
    title: "Which Sleep Metrics Matter?",
    href: "/sleep/which-sleep-metrics-matter",
    desc: "Start with timing and duration. Learn which estimates not to overread.",
  },
  {
    title: "Apple Watch vs. Oura for Sleep Tracking",
    href: "/sleep/apple-watch-vs-oura",
    desc: "When the watch you already own is enough, and when a ring might make sense.",
  },
  {
    title: "Why Sleep Matters for Alertness and Recovery",
    href: "/sleep/why-sleep-matters-for-biohacking",
    desc: "The findings on alertness, recovery and shift work, and the limits of the evidence.",
  },
  {
    title: "What Sleep Trackers Actually Measure",
    href: "/sleep/what-sleep-trackers-actually-measure",
    desc: "Your sleep tracker is not reading your brain. It is reading your wrist. Here is what that means for the data you are looking at every morning.",
  },
];

export default function SleepPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <h1 className="text-3xl font-bold text-navy md:text-4xl">
        Sleep Guides
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-navy/70">
        Understand what your watch or ring can tell you about sleep, where its
        estimates fall short, and which trends are worth following.
      </p>

      {/* Published Articles */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-navy">Published Guides</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {publishedArticles.map((article) => (
            <GuideLink from="/sleep"
              key={article.href}
              href={article.href}
              className="group rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent-dark">
                Sleep
              </span>
              <h3 className="mt-3 text-lg font-semibold text-navy group-hover:text-accent-dark transition-colors">
                {article.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/60">
                {article.desc}
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-accent-dark">
                Read guide &rarr;
              </span>
            </GuideLink>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-xl font-bold text-navy">Sleep-data cheat sheet</h2>
        <p className="mt-2 text-navy/70">A quick reference for deciding which numbers to follow.</p>
        <a className="mt-3 inline-block font-semibold text-accent-dark underline" href="/downloads/sleep-data-cheat-sheet.html">View or print the cheat sheet</a>
      </section>
    </div>
  );
}
