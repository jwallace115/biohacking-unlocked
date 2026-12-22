"use client";

import { useState } from "react";
import Link from "next/link";

type Variant = "panel" | "inline" | "footer";
type State = "idle" | "loading" | "done" | "error";

const COPY = {
  eyebrow: "The COA Checklist",
  heading: "Know what you're buying before you buy it",
  body: "Get the one-page COA verification checklist — the six checks that separate a real certificate from a reused one. Plus a monthly regulatory update when something actually changes.",
  compactHeading: "COA checklist + monthly regulatory update",
  compactBody: "The six checks, one page. Plus what actually changed each month.",
};

export default function EmailSignup({
  variant = "panel",
  source = "unknown",
}: {
  variant?: Variant;
  source?: string;
}) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "loading") return;
    setState("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, company }),
      });
      const data = await res.json();

      if (!res.ok) {
        setState("error");
        setMessage(data.error ?? "Something went wrong. Try again.");
        return;
      }

      setState("done");
      setMessage(
        data.alreadySubscribed
          ? "You're already on the list — check your inbox for the checklist."
          : "Check your inbox. The checklist is on its way."
      );
      if (data.alreadySubscribed === false) {
        window.gtag?.("event", "newsletter_signup", { placement: source });
      }
    } catch {
      setState("error");
      setMessage("Network error. Try again in a moment.");
    }
  }

  const dark = variant === "panel";

  const form = (
    <form onSubmit={onSubmit} className="mt-4">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`email-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${source}`}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          disabled={state === "loading" || state === "done"}
          className={
            "min-w-0 flex-1 rounded-md px-3 py-2 text-sm outline-none transition-colors disabled:opacity-60 " +
            (dark
              ? "border border-white/15 bg-white/5 text-white placeholder:text-white/30 focus:border-accent"
              : "border border-gray-300 bg-white text-navy placeholder:text-navy/30 focus:border-accent")
          }
        />
        {/* Honeypot — hidden from people, tempting to bots. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="hidden"
        />
        <button
          type="submit"
          disabled={state === "loading" || state === "done"}
          className="shrink-0 rounded-md bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "loading"
            ? "Sending…"
            : state === "done"
              ? "Sent"
              : "Send it to me"}
        </button>
      </div>

      {message && (
        <p
          role="status"
          className={
            "mt-3 text-xs " +
            (state === "error"
              ? "text-amber-600"
              : dark
                ? "text-accent"
                : "text-accent-dark")
          }
        >
          {message}
        </p>
      )}

      <p
        className={
          "mt-3 text-[11px] leading-relaxed " +
          (dark ? "text-white/35" : "text-navy/40")
        }
      >
        No spam, no selling your address, unsubscribe in one click.{" "}
        <Link
          href="/privacy-policy"
          className="underline underline-offset-2 hover:opacity-80"
        >
          Privacy policy
        </Link>
        .
      </p>
    </form>
  );

  if (variant === "footer") {
    return (
      <div>
        <p className="text-sm font-semibold text-white">
          {COPY.compactHeading}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-white/50">
          {COPY.compactBody}
        </p>
        {form}
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <aside className="mt-12 rounded-xl border border-gray-200 bg-gray-50 p-6">
        <p className="text-[10px] font-medium uppercase tracking-widest text-navy/40">
          {COPY.eyebrow}
        </p>
        <p className="mt-2 text-lg font-semibold text-navy">
          {COPY.compactHeading}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-navy/60">{COPY.body}</p>
        {form}
      </aside>
    );
  }

  return (
    <section className="bg-navy py-16 md:py-20">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <p className="text-[10px] font-medium uppercase tracking-widest text-accent">
          {COPY.eyebrow}
        </p>
        <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
          {COPY.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/55">
          {COPY.body}
        </p>
        <div className="mx-auto mt-2 max-w-md text-left">{form}</div>
      </div>
    </section>
  );
}
