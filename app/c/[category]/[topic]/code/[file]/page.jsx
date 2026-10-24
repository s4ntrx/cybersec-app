import { notFound } from "next/navigation";
import Link from "next/link";
import { ExternalLink, FileCode2, ShieldAlert, Terminal } from "lucide-react";
import CopyButton from "@/components/CopyButton";
import { getCategory, getScript, getTopic, githubFileUrl, topics } from "@/lib/content";
import { highlightedLines, numberedCodeHtml } from "@/lib/code";

export const dynamicParams = false;
export const generateStaticParams = () =>
  topics.flatMap((topic) => topic.scripts.map((script) => ({ category: topic.category, topic: topic.slug, file: script.slug })));

export async function generateMetadata({ params }) {
  const { category, topic, file } = await params;
  const script = getScript(category, topic, file);
  if (!script) return {};
  return {
    title: `${script.file} (${getTopic(category, topic).title})`,
    description: script.summary || `Source code of ${script.file}`,
    alternates: { canonical: `/c/${category}/${topic}/code/${file}/` },
  };
}

export default async function ScriptPage({ params }) {
  const { category: categorySlug, topic: topicSlug, file } = await params;
  const category = getCategory(categorySlug);
  const topic = getTopic(categorySlug, topicSlug);
  const script = getScript(categorySlug, topicSlug, file);
  if (!category || !topic || !script) notFound();

  const codeHtml = numberedCodeHtml(highlightedLines(script.source, script.language));
  const runnable = script.extension === ".py" || script.extension === ".sh";
  const interpreter = script.extension === ".py" ? "python3" : "bash";
  const command = `cd ${script.directory}\n${interpreter} ${script.file} --help`;
  const others = topic.scripts.filter((s) => s.slug !== script.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:text-cyan">Home</Link> <span aria-hidden="true">/</span>{" "}
        <Link href={`/c/${category.slug}/`} className="hover:text-cyan">{category.title}</Link> <span aria-hidden="true">/</span>{" "}
        <Link href={`/c/${category.slug}/${topic.slug}/`} className="hover:text-cyan">{topic.title}</Link> <span aria-hidden="true">/</span>{" "}
        <span className="text-ink">{script.file}</span>
      </nav>

      <header className="mt-8 space-y-4">
        <h1 className="break-all font-mono text-2xl font-bold text-strong sm:text-3xl">{script.file}</h1>
        {script.summary && <p className="max-w-3xl text-lg leading-relaxed text-muted">{script.summary}</p>}
        <ul className="flex flex-wrap gap-2 text-xs">
          <li className="rounded-full border border-line bg-surface px-3 py-1 font-bold uppercase tracking-wider text-cyan">{script.kind}</li>
          <li className="rounded-full border border-line bg-surface px-3 py-1 text-ink">{script.language}</li>
          <li className="rounded-full border border-line bg-surface px-3 py-1 text-ink">{script.lines} lines</li>
          {script.needsPrivileges && <li className="rounded-full border border-amber/40 bg-amber/10 px-3 py-1 text-amber">may need admin rights</li>}
        </ul>
      </header>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="source-heading" className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="source-heading" className="text-lg font-bold text-strong">Source</h2>
            <div className="flex flex-wrap items-center gap-3">
              <CopyButton text={script.source} label="Copy source" />
              <a href={githubFileUrl(script.path)} className="inline-flex items-center gap-1.5 text-sm text-cyan underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                View on GitHub <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="code-view mt-3 overflow-hidden rounded-xl border border-line">
            <pre aria-label={`Source code of ${script.file}`}>
              <code className="hljs" dangerouslySetInnerHTML={{ __html: codeHtml }} />
            </pre>
          </div>
          <p className="mt-3 text-xs text-muted">Click a line number to link to that line.</p>
        </section>

        <aside className="min-w-0 space-y-6 lg:sticky lg:top-36 lg:self-start" aria-label="About this script">
          <p className="flex items-start gap-3 rounded-lg border border-line bg-surface p-4 text-sm text-ink">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden="true" />
            Run security tools only on systems you own or have written permission to test.
          </p>
          {runnable && (
            <section aria-labelledby="run-heading">
              <h2 id="run-heading" className="mb-2 flex items-center gap-2 text-sm font-bold text-strong"><Terminal className="size-4 text-cyan" aria-hidden="true" /> Run it</h2>
              <div className="overflow-hidden rounded-lg border border-line bg-surface">
                <pre className="whitespace-pre-wrap break-all p-4 font-mono text-[0.78rem] leading-6 text-green">{command}</pre>
                <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-2 text-xs text-muted">
                  <span>After <code className="font-mono text-ink">pip install -r tools/requirements.txt</code></span>
                  <CopyButton text={command} label="Copy" />
                </div>
              </div>
            </section>
          )}
          {others.length > 0 && (
            <section aria-labelledby="others-heading">
              <h2 id="others-heading" className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">More in {topic.title}</h2>
              <ul className="space-y-1.5">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link href={`/c/${topic.category}/${topic.slug}/code/${other.slug}/`} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-ink transition-colors hover:bg-surface hover:text-cyan">
                      <FileCode2 className="size-4 shrink-0 text-cyan" aria-hidden="true" />
                      <span className="break-all font-mono text-[0.78rem]">{other.file}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
