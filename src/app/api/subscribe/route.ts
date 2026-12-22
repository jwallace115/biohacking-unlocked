import { NextResponse } from "next/server";

export function POST() {
  return NextResponse.json({ error: "New signups are paused during an editorial review." }, { status: 503 });
}
