import { NextResponse } from "next/server";
import { resolveVendorUrl } from "@/lib/site";
import { SITE_URL } from "@/lib/site";

/**
 * Affiliate redirect.
 *
 * /go/ascension            -> vendor storefront with ref
 * /go/ascension/bpc-157    -> specific product with ref
 *
 * Everything outbound routes through here so vendor URLs live in one file,
 * clicks are attributable, and crawlers are told to ignore the hop.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const target = resolveVendorUrl(slug ?? []);

  if (!target) {
    return NextResponse.redirect(`${SITE_URL}/best-peptide-sources`, 302);
  }

  return NextResponse.redirect(target, {
    status: 302,
    headers: {
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer-when-downgrade",
    },
  });
}
