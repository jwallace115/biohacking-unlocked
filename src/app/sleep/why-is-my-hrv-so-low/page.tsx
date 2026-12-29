import type { Metadata } from "next";
import ResearchGuide, { type ResearchGuideData } from "@/components/ResearchGuide";

const guide: ResearchGuideData = {
  "title": "Why Is My HRV So Low?",
  "description": "A low HRV reading is not automatically a problem. Learn what heart rate variability means, how wearables measure it, and why your own baseline matters.",
  "path": "/sleep/why-is-my-hrv-so-low",
  "published": "2026-12-22",
  "publishedLabel": "December 22, 2026",
  "hub": {
    "name": "Sleep Guides",
    "path": "/sleep"
  },
  "intro": [
    "You wake up feeling fine, check your watch, and find out your heart rate variability is supposedly in the basement. Then you see someone else’s number and wonder whether yours has always been too low.",
    "The better question is: low compared with what?"
  ],
  "answer": "A reading below someone else's is not necessarily unusual for you. A reading below your own typical range may be useful context, but it cannot establish what caused the change. Check what the device measured before chasing a higher number.",
  "sections": [
    {
      "heading": "What HRV actually measures",
      "paragraphs": [
        "Heart rate tells you how many times your heart beats per minute. Heart rate variability, or HRV, describes how the gaps between those beats change. If your heart rate averages 60 beats per minute, the gaps need not all be exactly one second.",
        "You can have about the same resting heart rate on two mornings and different HRV readings. A wearable HRV number is not itself a test for whether your heart rhythm is normal. [Apple’s explanation of heartbeat intervals](https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilitysdnn)."
      ]
    },
    {
      "heading": "Why your watch and ring can disagree",
      "paragraphs": [
        "First, check whether the apps report the same calculation. SDNN describes the spread of intervals between normal heartbeats. RMSSD emphasizes changes from one interval to the next. Both report milliseconds, but there is no fixed conversion between them.",
        "Apple HealthKit’s standard HRV field uses SDNN. Oura’s overnight HRV uses RMSSD. A third-party app may use different data or a different calculation, so check which measurement you are looking at. [Apple HealthKit](https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilitysdnn) and [Oura HRV documentation](https://support.ouraring.com/hc/en-us/articles/360025441974-Heart-Rate-Variability).",
        "Timing matters, too. An overnight average is a different slice of the day from a brief reading while awake. Optical watch and ring sensors estimate pulse timing; an electrocardiogram (ECG) measures the heart’s electrical activity. Even two devices reporting RMSSD can disagree."
      ]
    },
    {
      "heading": "What researchers found against an ECG",
      "paragraphs": [
        "The distinction becomes clearer when you compare wearables with a reference instrument.",
        "A [2026 methodological guideline](https://pubmed.ncbi.nlm.nih.gov/42495990/) cautions against treating HRV as a specific measure of sympathetic activity or a simple balance score. Recording length, respiration, posture and signal source affect interpretation. A [2026 systematic review](https://pubmed.ncbi.nlm.nih.gov/42655500/) included 43 studies, with 10 contributing quantitative comparisons of optical pulse variability versus ECG HRV; most were controlled/resting conditions. Its results cannot establish interchangeability during movement, sleep or everyday use."
      ],
      "evidence": [
        {
          "label": "Dial and colleagues (2025)",
          "href": "https://pubmed.ncbi.nlm.nih.gov/40834291/",
          "finding": "Five wearables were compared with ECG over 536 nights in 13 healthy adults. The two Oura generations tested performed best overall for overnight HRV agreement.",
          "limit": "Many nights but just 13 participants. This is not a ranking of every device or newer model."
        },
        {
          "label": "Casanova-Lizón and colleagues (2026)",
          "href": "https://pubmed.ncbi.nlm.nih.gov/42944412/",
          "finding": "In 23 healthy adults, the Garmin Forerunner 955 optical sensor was substantially more accurate for resting heart rate than absolute HRV during brief, controlled assessments.",
          "limit": "Short resting recordings in controlled conditions. Not an overnight measurement or a clinical diagnostic test."
        }
      ]
    },
    {
      "heading": "What to check before worrying about the number",
      "paragraphs": [
        "Compare like with like. Stick with the same device and metric. Compare overnight averages with other overnight averages, not with brief readings taken in another app. If you switch devices, start a new baseline rather than stitching the graphs together.",
        "Look at your usual range over several weeks. Your friend’s screenshot will not tell you whether a reading is unusual for you. [Oura’s baseline guidance](https://support.ouraring.com/hc/en-us/articles/360025441974-Heart-Rate-Variability).",
        "Note what else changed around a dip: travel, training, illness or a disrupted schedule. Those are observations, not proof of a cause. And pay attention to how you actually feel, independently of what the app reports. Our [sleep metrics guide](/sleep/which-sleep-metrics-matter) explains how to use trends rather than single readings."
      ]
    },
    {
      "heading": "When a number is not the important thing",
      "paragraphs": [
        "If a lasting unexplained shift worries you, discuss the trend and any symptoms with a healthcare professional. New or changing palpitations deserve clinical attention even if your watch scores look good. If palpitations occur with chest pain, shortness of breath, faintness or loss of consciousness, call emergency services. [MedlinePlus guidance](https://medlineplus.gov/ency/article/003081.htm)."
      ]
    },
    {
      "heading": "The bottom line",
      "paragraphs": [
        "Notice what these validation studies did not test: whether making your number higher makes you healthier. An instrument’s agreement with an ECG is a measurement question, not a promise about health.",
        "Our read: the useful question is whether something changed in the way you measured HRV, in your usual pattern, or in how you feel. A low number by itself is not a diagnosis, and a higher one is not automatically a win."
      ]
    }
  ],
  "sources": [
    {
      "label": "Apple HealthKit: SDNN",
      "href": "https://developer.apple.com/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilitysdnn"
    },
    {
      "label": "Oura: HRV measurement",
      "href": "https://support.ouraring.com/hc/en-us/articles/360025441974-Heart-Rate-Variability"
    },
    {
      "label": "Dial et al. (2025): nocturnal wearable validation",
      "href": "https://pubmed.ncbi.nlm.nih.gov/40834291/"
    },
    {
      "label": "Casanova-Lizón et al. (2026): Garmin device validation",
      "href": "https://pubmed.ncbi.nlm.nih.gov/42944412/"
    },
    {
      "label": "MedlinePlus: Heart palpitations",
      "href": "https://medlineplus.gov/ency/article/003081.htm"
    },
    {
      "label": "2026 HRV methodology guidelines",
      "href": "https://pubmed.ncbi.nlm.nih.gov/42495990/"
    },
    {
      "label": "Optical pulse variability versus ECG review",
      "href": "https://pubmed.ncbi.nlm.nih.gov/42655500/"
    }
  ],
  "related": [
    {
      "label": "Why am I still tired despite a high sleep score?",
      "href": "/sleep/tired-despite-high-sleep-score"
    },
    {
      "label": "Which sleep metrics matter?",
      "href": "/sleep/which-sleep-metrics-matter"
    }
  ],
  "disclaimer": "For general education, not medical advice. A wearable is not a substitute for a clinical evaluation."
};

export const metadata: Metadata = {
  title: guide.title, description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { type: "article", title: guide.title, description: guide.description, url: guide.path, publishedTime: guide.published, modifiedTime: "2026-12-29", images: [{ url: "/images/editorial/heart-rate-variability.png", width: 1200, height: 675 }] },
  twitter: { card: "summary_large_image", title: guide.title, description: guide.description, images: ["/images/editorial/heart-rate-variability.png"] },
};

export default function Page() { return <ResearchGuide guide={guide} />; }
