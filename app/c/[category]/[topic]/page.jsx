import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, ExternalLink, FileCode2, TriangleAlert } from "lucide-react";
import { accentOf } from "@/components/CategoryIcon";
import ProseHtml from "@/components/ProseHtml";
import StatusBadge from "@/components/StatusBadge";
import Toc from "@/components/Toc";
import { formatDate, getCategory, getTopic, githubFileUrl, githubTreeUrl, identifiersOf, topics, topicsOf } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => topics.map((topic) => ({ category: topic.category, topic: topic.slug }));

export async function generateMetadata({ params }) {
  const { category, topic: slug } = await params;
  const topic = getTopic(category, slug);
  return topic ? { title: topic.title, description: topic.summary, alternates: { canonical: `/c/${category}/${slug}/` } } : {};
}

const kindLabel = { detection: "Detection", prevention: "Prevention", other: "Other" };

function ScriptList({ topic }) {
  return (
    <ul className="space-y-2.5">
      {topic.scripts.map((script) => (
        <li key={script.path}>
          <Link href={`/c/${topic.category}/${topic.slug}/code/${script.slug}/`} className="group block rounded-lg border border-line bg-surface p-3.5 transition-colors hover:border-cyan/60">
            <span className="flex items-center gap-2 text-sm font-bold text-strong group-hover:text-cyan">
              <FileCode2 className="size-4 shrink-0 text-cyan" aria-hidden="true" />
              <span className="break-all font-mono text-[0.8rem]">{script.file}</span>
            </span>
            <span className="mt-1.5 flex flex-wrap gap-x-3 text-xs text-muted">
              <span>{kindLabel[script.kind]}</span>
              <span>{script.lines} lines</span>
              {script.needsPrivileges && <span className="text-amber">may need admin rights</span>}
            </span>
            {script.summary && <span className="mt-2 line-clamp-2 block text-xs leading-relaxed text-muted">{script.summary}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function TopicPage({ params }) {
  const { category: categorySlug, topic: topicSlug } = await params;
  const category = getCategory(categorySlug);
  const topic = getTopic(categorySlug, topicSlug);
  if (!category || !topic) notFound();

  const siblings = topicsOf(categorySlug);
  const position = siblings.findIndex((t) => t.slug === topic.slug);
  const next = siblings[position + 1];
  const previous = siblings[position - 1];
  const identifiers = identifiersOf(topic);
  const tocEntries = topic.headings.filter((h) => h.depth === 2);
  const accent = accentOf(categorySlug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:text-cyan">Home</Link> <span aria-hidden="true">/</span>{" "}
        <Link href={`/c/${category.slug}/`} className="hover:text-cyan">{category.title}</Link> <span aria-hidden="true">/</span>{" "}
        <span className="text-ink">{topic.title}</span>
      </nav>

      <header className="mt-8 max-w-4xl space-y-5">
        <p className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: accent }}>{category.title}</p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-strong sm:text-5xl">{topic.title}</h1>
        {topic.lead && <p className="max-w-3xl text-lg leading-relaxed text-ink/90 sm:text-xl" style={{ fontFamily: "var(--font-prose)" }}>{topic.lead}</p>}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <StatusBadge status={topic.status} />
          <span>{topic.lastReviewed ? `Reviewed ${formatDate(topic.lastReviewed)}` : "No review date recorded"}</span>
          {topic.readingMinutes && <span className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" />{topic.readingMinutes} min read</span>}
          <span className="inline-flex items-center gap-1.5"><FileCode2 className="size-4" aria-hidden="true" />{topic.scripts.length} {topic.scripts.length === 1 ? "script" : "scripts"}</span>
          <a href={topic.readme ? githubFileUrl(topic.readme) : githubTreeUrl(topic.dir)} className="inline-flex items-center gap-1.5 text-cyan underline underline-offset-2" target="_blank" rel="noopener noreferrer">
            {topic.readme ? "Edit on GitHub" : "View folder"} <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
        {identifiers.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Standards covered">
            {identifiers.map((item) => (
              <li key={item.id}>
                <a href={item.url} target="_blank" rel="noopener noreferrer" title={`${item.kind} reference`} className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-xs text-ink transition-colors hover:border-cyan/60 hover:text-cyan">
                  <span className="text-muted">{item.kind}</span> <span className="font-mono">{item.id}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {topic.status.startsWith("Draft") && (
        <p className="mt-8 flex max-w-4xl items-start gap-3 rounded-lg border border-amber/40 bg-amber/10 p-4 text-sm text-ink">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden="true" />
          This page is a draft: its scripts were tested in a lab, but its references still need an independent review.
        </p>
      )}

      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <article className="min-w-0">
          {tocEntries.length > 1 && (
            <details className="mb-8 rounded-lg border border-line bg-surface lg:hidden">
              <summary className="cursor-pointer select-none px-4 py-3 text-sm font-bold text-strong">On this page</summary>
              <ul className="space-y-1 border-t border-line px-4 py-3 text-sm">
                {tocEntries.map((entry) => <li key={entry.id}><a href={`#${entry.id}`} className="text-muted hover:text-cyan">{entry.text}</a></li>)}
              </ul>
            </details>
          )}
          {topic.virtual ? (
            <div className="space-y-5">
              <p className="rounded-lg border border-line bg-surface p-4 text-sm text-muted">
                This folder has scripts but no documentation page yet. The scripts below are real and linked to the repository.
              </p>
              <ScriptList topic={topic} />
            </div>
          ) : (
            <ProseHtml html={topic.html} />
          )}
        </article>

        <aside className="min-w-0 space-y-8 lg:sticky lg:top-36 lg:max-h-[calc(100vh-10rem)] lg:self-start lg:overflow-y-auto lg:pr-1" aria-label="Topic navigation">
          {tocEntries.length > 1 && <div className="hidden lg:block"><Toc entries={tocEntries} /></div>}
          {!topic.virtual && topic.scripts.length > 0 && (
            <section aria-labelledby="scripts-heading">
              <h2 id="scripts-heading" className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">Scripts ({topic.scripts.length})</h2>
              <ScriptList topic={topic} />
            </section>
          )}
          {topic.mapping.length > 0 && (
            <section aria-labelledby="standards-heading">
              <h2 id="standards-heading" className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">Standards</h2>
              <dl className="divide-y divide-line rounded-lg border border-line bg-surface text-sm">
                {topic.mapping.filter((row) => !/^(not applicable)$/i.test(row.value)).map((row) => (
                  <div key={row.framework} className="px-3.5 py-2.5">
                    <dt className="text-xs text-muted">{row.framework}</dt>
                    <dd className="mt-0.5 text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </aside>
      </div>

      <nav aria-label="More topics in this category" className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        {previous ? (
          <Link href={`/c/${category.slug}/${previous.slug}/`} className="rounded-xl border border-line bg-surface p-5 transition-colors hover:border-cyan/60">
            <span className="inline-flex items-center gap-1 text-xs text-muted"><ArrowLeft className="size-3" aria-hidden="true" /> Previous</span>
            <span className="mt-1 block font-bold text-strong">{previous.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/c/${category.slug}/${next.slug}/`} className="rounded-xl border border-line bg-surface p-5 text-right transition-colors hover:border-cyan/60">
            <span className="inline-flex items-center gap-1 text-xs text-muted">Next <ArrowRight className="size-3" aria-hidden="true" /></span>
            <span className="mt-1 block font-bold text-strong">{next.title}</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
