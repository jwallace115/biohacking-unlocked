import { NextResponse } from "next/server";

export function GET() {
  return new NextResponse("This affiliate link is no longer available.", {
    status: 410,
    headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" },
  });
}
