"use client";

import Link from "next/link";

export default function GuideLink({
  href, from, children, className,
}: {
  href: string;
  from: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={className} onClick={() => {
      window.gtag?.("event", "guide_link_click", { from_page: from, to_guide: href });
    }}>
      {children}
    </Link>
  );
}
