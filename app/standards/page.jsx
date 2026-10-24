import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { standardsIndex } from "@/lib/content";

export const metadata = {
  title: "Browse by standard",
  description: "Find which topics and scripts cover a given MITRE ATT&CK technique, CWE, CAPEC or OWASP Top 10 category.",
};

const idOf = (kind) => `std-${kind.toLowerCase().replace(/\W+/g, "-")}`;

export default function StandardsPage() {
  const grouped = Object.entries(Object.groupBy(standardsIndex(), (item) => item.kind));

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-4xl font-bold tracking-tight text-strong">Browse by standard</h1>
      <p className="mb-8 mt-3 text-lg leading-relaxed text-muted">
        Built from the &quot;Standards mapping&quot; table on each topic page. Topics written before that table existed are not listed yet.
      </p>
      <nav aria-label="Jump to a standard" className="mb-12 flex flex-wrap gap-2">
        {grouped.map(([kind, items]) => (
          <a key={kind} href={`#${idOf(kind)}`} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-ink transition-colors hover:border-cyan/60 hover:text-cyan">
            {kind} <span className="font-mono text-xs text-muted">{items.length}</span>
          </a>
        ))}
      </nav>
      <div className="space-y-14">
        {grouped.map(([kind, items]) => (
          <section key={kind} id={idOf(kind)} aria-labelledby={`${idOf(kind)}-heading`}>
            <h2 id={`${idOf(kind)}-heading`} className="border-b border-line pb-3 text-2xl font-bold text-strong">{kind}</h2>
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 font-mono font-bold text-cyan underline underline-offset-2">
                    {item.id} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                  <ul className="flex flex-wrap gap-2 sm:justify-end">
                    {item.topics.map((topic) => (
                      <li key={`${topic.category}/${topic.slug}`}>
                        <Link href={`/c/${topic.category}/${topic.slug}/`} className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-ink transition-colors hover:border-cyan/60 hover:text-cyan">{topic.title}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
