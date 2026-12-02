import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Breadcrumb, Page } from "@/components/PageHeader";
import { standardsIndex } from "@/lib/content";
import { card } from "@/lib/ui";

export const metadata = {
  title: "Browse by standard",
  description: "Find which topics and scripts cover a given MITRE ATT&CK technique, CWE, CAPEC or OWASP Top 10 category.",
  alternates: { canonical: "/standards/" },
};

export default function StandardsPage() {
  const grouped = Object.entries(Object.groupBy(standardsIndex(), (item) => item.kind));

  return (
    <Page narrow>
      <Breadcrumb trail={[{ label: "Overview", href: "/" }, { label: "Security standards" }]} />
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-heading sm:text-4xl">Browse by standard</h1>
      <p className="mb-10 mt-3 leading-relaxed text-subtle">
        Built from the &quot;Standards mapping&quot; table on each topic page. Topics written before that table existed are not listed yet.
      </p>
      <nav aria-label="Standards" className="mb-8 flex flex-wrap gap-2">
        {grouped.map(([kind]) => (
          <a key={kind} href={`#h-${kind.replace(/\W+/g, "-")}`} className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-brand/50 hover:text-brand">{kind}</a>
        ))}
      </nav>
      <div className="space-y-8">
        {grouped.map(([kind, items]) => (
          <section key={kind} aria-labelledby={`h-${kind.replace(/\W+/g, "-")}`} className={`${card} p-6`}>
            <h2 id={`h-${kind.replace(/\W+/g, "-")}`} className="border-b border-line pb-3 text-xl font-semibold text-heading">
              {kind} <span className="ml-1 text-sm font-normal text-muted">{items.length} identifiers</span>
            </h2>
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between">
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand-dark underline underline-offset-2">
                    {item.id} <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                  <ul className="flex flex-wrap gap-2 sm:justify-end">
                    {item.topics.map((topic) => (
                      <li key={`${topic.category}/${topic.slug}`}>
                        <Link href={`/c/${topic.category}/${topic.slug}/`} className="rounded-md border border-line bg-canvas px-2.5 py-1 text-sm text-ink transition-colors hover:border-brand/50 hover:text-brand">{topic.title}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  );
}
