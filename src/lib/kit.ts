/**
 * Kit (formerly ConvertKit) v4 client.
 *
 * Two calls, deliberately:
 *   1. POST /v4/subscribers          — upsert the subscriber
 *   2. POST /v4/forms/{id}/subscribers/{sid} — add them to the form, which is
 *      what triggers Kit's incentive email (i.e. delivers the lead magnet)
 *
 * Config lives in env so no keys are ever committed:
 *   KIT_API_KEY   — Account settings -> Developer -> add a new V4 key
 *   KIT_FORM_ID   — the numeric id in the form's Kit URL
 */

const KIT_API = "https://api.kit.com/v4";

export type SubscribeResult =
  | { ok: true; alreadySubscribed: boolean }
  | { ok: false; reason: "unconfigured" | "rejected" | "error"; detail?: string };

export function kitIsConfigured(): boolean {
  return Boolean(process.env.KIT_API_KEY && process.env.KIT_FORM_ID);
}

async function kitFetch(path: string, body: unknown) {
  return fetch(`${KIT_API}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Kit-Api-Key": process.env.KIT_API_KEY as string,
    },
    body: JSON.stringify(body),
    // Never let a slow upstream hang the request.
    signal: AbortSignal.timeout(10_000),
  });
}

export async function subscribe(
  email: string,
  opts: { referrer?: string; source?: string } = {}
): Promise<SubscribeResult> {
  if (!kitIsConfigured()) return { ok: false, reason: "unconfigured" };

  try {
    const createRes = await kitFetch("/subscribers", {
      email_address: email,
      fields: opts.source ? { signup_source: opts.source } : undefined,
    });

    if (createRes.status === 401 || createRes.status === 403) {
      return { ok: false, reason: "error", detail: "kit auth rejected" };
    }
    if (!createRes.ok && createRes.status !== 202) {
      return { ok: false, reason: "rejected", detail: `create ${createRes.status}` };
    }

    const created = (await createRes.json()) as {
      subscriber?: { id?: number };
    };
    const id = created.subscriber?.id;
    if (!id) return { ok: false, reason: "error", detail: "no subscriber id" };

    const formRes = await kitFetch(
      `/forms/${process.env.KIT_FORM_ID}/subscribers/${id}`,
      { referrer: opts.referrer }
    );

    if (!formRes.ok) {
      return { ok: false, reason: "rejected", detail: `form ${formRes.status}` };
    }

    // 200 means they were already on this form; 201 means newly added.
    return { ok: true, alreadySubscribed: formRes.status === 200 };
  } catch (err) {
    return {
      ok: false,
      reason: "error",
      detail: err instanceof Error ? err.message : "unknown",
    };
  }
}

/** Conservative email check — reject the obviously broken, let Kit judge the rest. */
export function looksLikeEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length >= 6 &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value)
  );
}
