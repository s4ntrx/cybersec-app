import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, ShieldAlert, Terminal } from "lucide-react";
import CopyButton from "@/components/CopyButton";
import { LabScriptNotice } from "@/components/LabSafetyNotice";
import { Breadcrumb, Page } from "@/components/PageHeader";
import { getCategory, getScript, getTopic, githubFileUrl, topics } from "@/lib/content";
import { highlightedLines } from "@/lib/code";
import { isLabPath } from "@/lib/safety.mjs";
import { card, chip } from "@/lib/ui";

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

  const lines = highlightedLines(script.source, script.language);
  const runnable = script.extension === ".py" || script.extension === ".sh";
  const interpreter = script.extension === ".py" ? "python3" : "bash";
  const command = `cd ${script.directory}\n${interpreter} ${script.file} --help`;

  return (
    <Page>
      <Breadcrumb trail={[
        { label: "Overview", href: "/" },
        { label: category.title, href: `/c/${category.slug}/` },
        { label: topic.title, href: `/c/${category.slug}/${topic.slug}/` },
        { label: script.file },
      ]} />

      <header className={`${card} mt-5 space-y-3 p-6 sm:p-8`}>
        <h1 className="break-all font-mono text-2xl font-bold tracking-tight text-heading sm:text-3xl">{script.file}</h1>
        {script.summary && <p className="max-w-3xl leading-relaxed text-muted">{script.summary}</p>}
        <ul className="flex flex-wrap gap-2">
          <li className="rounded bg-brand-soft px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-brand-dark">{script.kind}</li>
          <li className={chip}>{script.language}</li>
          <li className={chip}>{script.lines} lines</li>
          {script.needsPrivileges && <li className="rounded border border-warn/25 bg-warn-soft px-2 py-0.5 text-xs text-warn">may need admin rights</li>}
        </ul>
      </header>

      <p className="mt-4 flex items-start gap-3 rounded-lg border border-warn/25 bg-warn-soft p-4 text-sm text-ink">
        <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden="true" />
        <span>
          Run security tools only on systems you own or have written permission to test. Read the{" "}
          <Link href="/rules/" className="font-medium text-brand-dark underline underline-offset-2">rules of use</Link>.
        </span>
      </p>
      {isLabPath(script.path) && <LabScriptNotice categorySlug={category.slug} topicSlug={topic.slug} />}

      {runnable && (
        <section aria-labelledby="run-heading" className="mt-8">
          <h2 id="run-heading" className="flex items-center gap-2 text-lg font-semibold text-heading"><Terminal className="size-5 text-brand" aria-hidden="true" /> Run it</h2>
          <div className="mt-3 overflow-hidden rounded-lg bg-navy-deep">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 text-xs text-slate-300">
              <span>From the repository root, after <code className="font-mono text-sky-300">pip install -r tools/requirements.txt</code></span>
              <CopyButton text={command} label="Copy commands" dark />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-sm text-sky-200">{command}</pre>
          </div>
        </section>
      )}

      <section aria-labelledby="source-heading" className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="source-heading" className="text-lg font-semibold text-heading">Source</h2>
          <div className="flex flex-wrap items-center gap-3">
            <CopyButton text={script.source} label="Copy source" />
            <a href={githubFileUrl(script.path)} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-dark underline underline-offset-2" target="_blank" rel="noopener noreferrer">
              View on GitHub <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="code-view mt-3 overflow-hidden rounded-lg bg-navy-deep">
          <pre aria-label={`Source code of ${script.file}`}>
            <code className="hljs" dangerouslySetInnerHTML={{ __html: lines.map((line) => `<span class="line">${line || " "}</span>`).join("") }} />
          </pre>
        </div>
      </section>
    </Page>
  );
}
