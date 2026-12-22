export const SITE_URL = "https://www.biohackingunlocked.com";
export const SITE_NAME = "Biohacking Unlocked";
export const SITE_TAGLINE = "Research First. Hype Never.";

export const AUTHOR = {
  name: "Scott Williams",
  jobTitle: "Firefighter / Paramedic",
  description:
    "Firefighter and paramedic in Florida with 25+ years of experience. Researches peptides and biohacking tools and publishes what the evidence actually shows.",
  url: `${SITE_URL}/about`,
};

/**
 * Affiliate vendor registry.
 *
 * Outbound affiliate links route through /go/[vendor]/[product] rather than
 * linking to the vendor directly. That gives us one place to change a URL,
 * click tracking, and a clean rel="sponsored" boundary.
 */
export type Vendor = {
  name: string;
  /** Path appended to the vendor origin for the bare storefront link. */
  home: string;
  origin: string;
  /** Suffix appended to every URL, e.g. an affiliate ref segment. */
  refSuffix: string;
  /** Product key -> path on the vendor site. */
  products: Record<string, string>;
};

export const VENDORS: Record<string, Vendor> = {
  ascension: {
    name: "Ascension Peptides",
    origin: "https://ascensionpeptides.com",
    home: "",
    refSuffix: "ref/Biohackingunlocked",
    products: {
      "bpc-157": "product/bpc-157-10mg",
      "tb-500": "product/tb-500-5mg",
      "ghk-cu": "product/ghk-cu-100mg",
      "cjc-1295": "product/cjc-1295-5mg",
      ipamorelin: "Ipamorelin",
      sermorelin: "Sermorelin",
      selank: "product/selank-10mg",
      semax: "product/semax-10mg",
      "melanotan-2": "product/melanotan-ii-10mg",
      retatrutide: "product/r-10",
      "wolverine-stack": "product/wolverine-stack",
      "gh-stack": "product/fit-stack-cjc-1295-ipamorelin",
    },
  },
};

/** Resolve a /go/ slug to the real outbound URL, or null if unknown. */
export function resolveVendorUrl(slug: string[]): string | null {
  const [vendorKey, productKey] = slug;
  const vendor = VENDORS[vendorKey];
  if (!vendor) return null;

  const path = productKey ? vendor.products[productKey] : vendor.home;
  if (path === undefined) return null;

  const parts = [vendor.origin, path, vendor.refSuffix].filter(Boolean);
  return `${parts.join("/")}/`;
}

/** The internal href an affiliate link should point at. */
export function goHref(vendorKey: string, productKey?: string): string {
  return productKey ? `/go/${vendorKey}/${productKey}` : `/go/${vendorKey}`;
}
