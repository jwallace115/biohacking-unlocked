import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/downloads/coa-verification-checklist.pdf",
        destination: "/peptide-coa-explained",
        permanent: false,
      },
      {
        source: "/sleep/is-apple-watch-good-enough-for-sleep-tracking",
        destination: "/sleep/apple-watch-vs-oura",
        permanent: true,
      },
      {
        source: "/sleep/oura-ring-review",
        destination: "/sleep/apple-watch-vs-oura",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
