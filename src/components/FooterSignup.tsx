"use client";

import { usePathname } from "next/navigation";
import EmailSignup from "@/components/EmailSignup";

export default function FooterSignup() {
  const path = usePathname();
  if (path === "/" || path === "/sleep" || path?.startsWith("/sleep/")) return null;
  return (
    <div className="mb-10 border-b border-white/10 pb-10">
      <div className="max-w-xl">
        <EmailSignup variant="footer" source="footer" />
      </div>
    </div>
  );
}
