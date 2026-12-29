import Link from "next/link";
import { SITE_NAME } from "@/lib/site";
import updates from "@/lib/article-updates.json";
import checks from "@/lib/article-checks.json";

const revisions = updates as Record<string, { updated: string; note: string }>;
const researchChecks = checks as Record<string, string>;
const format = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const display = (date: string) => format.format(new Date(date + "T00:00:00Z"));

export function lastSubstantiveRevision(path: string, fallback: string): string {
  return revisions[path]?.updated ?? fallback;
}

export default function ArticleDates({ path, published, revised }: { path: string; published?: string; revised?: string }) {
  const lastRevision = revisions[path]?.updated ?? revised;
  const checked = researchChecks[path];
  return (
    <div className="mt-2 space-y-1 text-sm text-navy/70">
      <p>By <Link href="/editorial-policy" className="underline">{SITE_NAME}</Link></p>
      <p className="flex flex-wrap gap-x-3 gap-y-1">
        {published && <span>Published <time dateTime={published}>{display(published)}</time></span>}
        {lastRevision && <span>Last revised <time dateTime={lastRevision}>{display(lastRevision)}</time></span>}
        {checked && <span>Research checked <time dateTime={checked}>{display(checked)}</time></span>}
      </p>
      {checked && <p className="text-xs"><Link href="/editorial-policy" className="underline">About our research checks</Link></p>}
    </div>
  );
}
