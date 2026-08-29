import { NextResponse } from "next/server";
import { looksLikeEmail, subscribe, kitIsConfigured } from "@/lib/kit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Crude in-memory throttle. Per-instance only, but it stops naive abuse. */
const seen = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function rateLimited(key: string): boolean {
  const now = Date.now();
  const hits = (seen.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  seen.set(key, hits);
  if (seen.size > 5000) seen.clear();
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  let payload: { email?: unknown; source?: unknown; company?: unknown };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill a hidden field. Answer 200 so bots
  // cannot distinguish success from rejection.
  if (typeof payload.company === "string" && payload.company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  if (!looksLikeEmail(payload.email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 }
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in a minute." },
      { status: 429 }
    );
  }

  if (!kitIsConfigured()) {
    console.warn("[subscribe] KIT_API_KEY / KIT_FORM_ID not set");
    return NextResponse.json(
      { error: "Signups aren't switched on yet. Try again shortly." },
      { status: 503 }
    );
  }

  const result = await subscribe(payload.email, {
    referrer: request.headers.get("referer") ?? undefined,
    source: typeof payload.source === "string" ? payload.source : undefined,
  });

  if (!result.ok) {
    console.error("[subscribe] failed:", result.reason, result.detail);
    return NextResponse.json(
      { error: "Something went wrong on our end. Try again in a moment." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    alreadySubscribed: result.alreadySubscribed,
  });
}
