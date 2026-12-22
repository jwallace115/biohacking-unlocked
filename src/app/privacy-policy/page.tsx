import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Biohacking Unlocked uses analytics, hosting, contact and newsletter services.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 text-navy md:py-20">
      <h1 className="text-3xl font-bold md:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-navy/70">Updated December 21, 2026</p>
      <section className="mt-8">
        <h2 className="text-xl font-bold">Analytics and browser storage</h2>
        <p className="mt-2 leading-relaxed">We use Google Analytics 4 to measure visits, page activity and interactions such as clicking a guide link. Google Analytics can use first-party cookies and browser identifiers to distinguish browsers and sessions. The notice on the site can be dismissed; dismissing it does not change Analytics behavior. You can manage or block cookies in your browser.</p>
        <p className="mt-2 leading-relaxed">We do not intentionally send contact form names, email addresses or messages to Google Analytics. Read <a href="https://business.safety.google/privacy/" className="text-accent-dark underline">how Google uses information from partner sites</a>.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-bold">Hosting and messages</h2>
        <p className="mt-2 leading-relaxed">Vercel hosts the site and may process request logs such as device, network and request details. If you submit a contact form, Formspree processes your name, email address, selected reason and message on our behalf so we can respond. Please do not send personal medical information through the form.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-bold">Newsletter and outside links</h2>
        <p className="mt-2 leading-relaxed">New newsletter signups are paused during editorial review. Kit is the provider used for previous subscriptions and may retain the email address and signup source you supplied. Existing readers can use the unsubscribe link in a newsletter or contact us about their information. Other websites have their own privacy policies.</p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-bold">Privacy questions</h2>
        <p className="mt-2 leading-relaxed">This website is intended for adults. To ask about your information, use our <Link href="/contact" className="text-accent-dark underline">contact form</Link>.</p>
      </section>
    </article>
  );
}
