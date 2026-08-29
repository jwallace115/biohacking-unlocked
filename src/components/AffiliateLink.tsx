"use client";

import { goHref } from "@/lib/site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Outbound affiliate link.
 *
 * Fires a GA4 `affiliate_click` event before navigating, so we can finally
 * separate "nobody visits" from "visitors don't click". Mark this event as a
 * key event in GA4 to make it a conversion.
 */
export default function AffiliateLink({
  vendor,
  product,
  placement,
  className,
  children,
}: {
  vendor: string;
  product?: string;
  /** Where on the site the click came from, e.g. "affiliate-box" */
  placement: string;
  className?: string;
  children: React.ReactNode;
}) {
  const href = goHref(vendor, product);

  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className={className}
      onClick={() => {
        window.gtag?.("event", "affiliate_click", {
          vendor,
          product: product ?? "(storefront)",
          placement,
          link_url: href,
        });
      }}
    >
      {children}
    </a>
  );
}
