import Link from "next/link";

const navLinks = [
  { href: "/articles", label: "Latest Articles" },
  { href: "/start-here", label: "Start Here" },
  { href: "/sleep", label: "Sleep" },
  { href: "/peptides", label: "Peptides" },
  { href: "/best-peptide-sources", label: "Vendor Claims" },
  { href: "/about", label: "About" },
];

const resourceLinks = [
  { href: "/peptide-coa-explained", label: "Lab Reports Explained" },
  { href: "/how-to-identify-fake-peptides", label: "Research-Use Labels" },
  { href: "/peptide-side-effects", label: "Side Effects" },
  { href: "/peptide-quality-testing", label: "Quality Testing" },
  { href: "/peptide-research-safety", label: "Research Safety" },
];

const legalLinks = [
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/editorial-policy", label: "Editorial Policy" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70 mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="text-lg font-bold text-white">
              Biohacking<span className="text-accent">Unlocked</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              Research First. Hype Never. Your trusted starting point for
              evidence-based biohacking education.
            </p>
            <a className="mt-3 inline-block text-sm underline hover:text-white" href="/feed.xml">Follow via RSS</a>
          </div>

          {/* Navigate */}
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Navigate
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Resources
            </p>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </p>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed">Peptide vendor recommendations are paused during editorial review.</p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs">
          &copy; {new Date().getFullYear()} Biohacking Unlocked. All rights
          reserved. For educational and research purposes only.
        </div>
      </div>
    </footer>
  );
}
