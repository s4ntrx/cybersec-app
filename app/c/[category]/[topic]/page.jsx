import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CircleCheck, ExternalLink, FileCode2, TriangleAlert } from "lucide-react";
import { Breadcrumb, Page } from "@/components/PageHeader";
import { LabSafetyNotice } from "@/components/LabSafetyNotice";
import Quiz from "@/components/Quiz";
import StatusBadge from "@/components/StatusBadge";
import { formatDate, getCategory, getTopic, githubFileUrl, githubTreeUrl, identifiersOf, topics, topicsOf } from "@/lib/content";
import { buildQuiz, lessonMap, objectivesOf, splitSections } from "@/lib/lesson";
import { isLabPath } from "@/lib/safety.mjs";
import { card, cardLink, chip } from "@/lib/ui";

export const dynamicParams = false;
export const generateStaticParams = () => topics.map((topic) => ({ category: topic.category, topic: topic.slug }));

export async function generateMetadata({ params }) {
  const { category, topic: slug } = await params;
  const topic = getTopic(category, slug);
  return topic ? { title: topic.title, description: topic.summary, alternates: { canonical: `/c/${category}/${slug}/` } } : {};
}

const kindLabel = { detection: "Detection", prevention: "Prevention", other: "Other" };

function Labs({ topic }) {
  return (
    <section id="labs" className={`${card} p-6 sm:p-8`} aria-labelledby="labs-heading">
      <h2 id="labs-heading" className="text-[1.375rem] font-semibold tracking-tight text-heading">Practical Python labs</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Open a script to read its source and copy the run commands. Run security tools only on systems you own or have written permission to test.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {topic.scripts.map((script) => (
          <li key={script.path}>
            <Link href={`/c/${topic.category}/${topic.slug}/code/${script.slug}/`} className={`${cardLink} group block h-full bg-canvas p-4`}>
              <span className="flex items-center gap-2 text-sm font-semibold text-heading group-hover:text-brand">
                <FileCode2 className="size-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="break-all font-mono">{script.file}</span>
              </span>
              <span className="mt-2 flex flex-wrap gap-1.5">
                <span className={chip}>{kindLabel[script.kind]}</span>
                <span className={chip}>{script.lines} lines</span>
                {script.needsPrivileges && <span className="rounded border border-warn/25 bg-warn-soft px-2 py-0.5 text-xs text-warn">may need admin rights</span>}
              </span>
              {script.summary && <span className="mt-2 line-clamp-3 block text-sm leading-relaxed text-subtle">{script.summary}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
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
  const isLab = isLabPath(topic.dir);

  const { lead, sections } = topic.virtual ? { lead: "", sections: [] } : splitSections(topic.html);
  const body = sections.filter((s) => s.kind !== "references");
  const references = sections.filter((s) => s.kind === "references");
  const quiz = buildQuiz(topic);
  const objectives = objectivesOf(topic, sections);
  const map = lessonMap(topic, sections, quiz.length > 0);

  const toc = [
    isLab && { id: "lab-safety", text: "Lab safety rules" },
    objectives.length > 0 && { id: "objectives", text: "Learning objectives" },
    ...body.map((s) => ({ id: s.id, text: s.title })),
    topic.scripts.length > 0 && { id: "labs", text: "Practical Python labs" },
    quiz.length > 0 && { id: "knowledge-check", text: "Knowledge check" },
    ...references.map((s) => ({ id: s.id, text: s.title })),
  ].filter(Boolean);

  const tocList = (
    <ul className="space-y-1 border-l border-line text-sm">
      {toc.map((entry) => (
        <li key={entry.id}><a href={`#${entry.id}`} className="-ml-px block border-l border-transparent py-1 pl-3 text-subtle transition-colors hover:border-brand hover:text-brand">{entry.text}</a></li>
      ))}
    </ul>
  );

  return (
    <Page>
      <Breadcrumb trail={[{ label: "Overview", href: "/" }, { label: category.title, href: `/c/${category.slug}/` }, { label: topic.title }]} />

      <header className={`${card} mt-5 space-y-4 p-6 sm:p-8`}>
        <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">{topic.title}</h1>
        {topic.summary && <p className="max-w-3xl leading-relaxed text-muted">{topic.summary}</p>}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-subtle">
          <StatusBadge status={topic.status} />
          <span>{topic.lastReviewed ? `Last reviewed ${formatDate(topic.lastReviewed)}` : "No review date recorded"}</span>
          <span className="inline-flex items-center gap-1.5"><FileCode2 className="size-4" aria-hidden="true" />{topic.scripts.length} {topic.scripts.length === 1 ? "script" : "scripts"}</span>
          <a href={topic.readme ? githubFileUrl(topic.readme) : githubTreeUrl(topic.dir)} className="inline-flex items-center gap-1.5 font-medium text-brand-dark underline underline-offset-2" target="_blank" rel="noopener noreferrer">
            {topic.readme ? "Edit this page on GitHub" : "View folder on GitHub"} <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
        {identifiers.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Standards covered">
            {identifiers.map((item) => (
              <li key={item.id}>
                <a href={item.url} target="_blank" rel="noopener noreferrer" title={`${item.kind} reference`} className="inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas px-2.5 py-1 text-xs text-ink transition-colors hover:border-brand/50 hover:text-brand">
                  <span className="text-muted">{item.kind}</span> <span className="font-medium">{item.id}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {topic.status.startsWith("Draft") && (
        <p className="mt-4 flex items-start gap-3 rounded-lg border border-warn/25 bg-warn-soft p-4 text-sm text-ink">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden="true" />
          This page is a draft: its scripts were tested in a lab, but its references still need an independent review.
        </p>
      )}

      {isLab && <div className="mt-4"><LabSafetyNotice /></div>}

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_16rem]">
        <article className="min-w-0 space-y-6">
          <details className={`${card} px-5 py-3 xl:hidden`}>
            <summary className="cursor-pointer select-none text-sm font-semibold text-heading">On this page</summary>
            <nav aria-label="On this page" className="mt-3">{tocList}</nav>
          </details>

          {objectives.length > 0 && (
            <section id="objectives" className={`${card} p-6 sm:p-8`} aria-labelledby="objectives-heading">
              <h2 id="objectives-heading" className="text-[1.375rem] font-semibold tracking-tight text-heading">After this lesson you can</h2>
              <ul className="mt-4 space-y-2.5">
                {objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" /> {objective}
                  </li>
                ))}
              </ul>
              {map.length > 1 && (
                <nav aria-label="Lesson map" className="mt-8 border-t border-line pt-6">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">Lesson map</p>
                  <ol className="flex gap-0 overflow-x-auto pb-2">
                    {map.map((step, i) => (
                      <li key={step.label} className="relative flex min-w-28 flex-1 flex-col items-center text-center">
                        {i > 0 && <span aria-hidden="true" className="absolute right-1/2 top-4 h-px w-full bg-line" />}
                        <a href={step.href} className="group relative z-10 flex flex-col items-center gap-2">
                          <span className="flex size-8 items-center justify-center rounded-full border border-brand/40 bg-surface text-xs font-semibold text-brand-dark transition-colors group-hover:bg-action group-hover:text-white">{i + 1}</span>
                          <span className="px-1 text-xs font-medium text-ink group-hover:text-brand">{step.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </section>
          )}

          {lead && <div className="prose-guide" dangerouslySetInnerHTML={{ __html: lead }} />}

          {topic.virtual && (
            <p className="rounded-lg border border-line bg-surface p-4 text-sm text-muted">This folder has scripts but no documentation page yet. The scripts below are real and linked to the repository.</p>
          )}

          {body.map((section) => (
            <section key={section.id} aria-label={section.title} className={`${card} p-6 sm:p-8`}>
              <div className="prose-guide" dangerouslySetInnerHTML={{ __html: section.html }} />
            </section>
          ))}

          {topic.scripts.length > 0 && <Labs topic={topic} />}

          {quiz.length > 0 && (
            <section id="knowledge-check" className={`${card} p-6 sm:p-8`} aria-labelledby="quiz-heading">
              <h2 id="quiz-heading" className="text-[1.375rem] font-semibold tracking-tight text-heading">Check what you have covered</h2>
              <p className="mb-6 mt-2 text-sm leading-relaxed text-muted">
                These questions are generated from this lesson&apos;s category, standards mapping and scripts. They test where things live in the guide, not how well you understand the concepts. Nothing is saved or tracked.
              </p>
              <Quiz questions={quiz} />
            </section>
          )}

          {references.map((section) => (
            <section key={section.id} aria-label={section.title} className={`${card} p-6 sm:p-8`}>
              <div className="prose-guide" dangerouslySetInnerHTML={{ __html: section.html }} />
            </section>
          ))}

          <nav aria-label="More lessons in this category" className="grid gap-4 pt-4 sm:grid-cols-2">
            {previous ? (
              <Link href={`/c/${category.slug}/${previous.slug}/`} className={`${cardLink} group p-4`}>
                <span className="inline-flex items-center gap-1 text-xs text-muted"><ArrowLeft className="size-3" aria-hidden="true" /> Previous lesson</span>
                <span className="mt-1 block font-semibold text-heading group-hover:text-brand">{previous.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/c/${category.slug}/${next.slug}/`} className={`${cardLink} group p-4 text-right`}>
                <span className="inline-flex items-center gap-1 text-xs text-muted">Next lesson <ArrowRight className="size-3" aria-hidden="true" /></span>
                <span className="mt-1 block font-semibold text-heading group-hover:text-brand">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="hidden xl:block" aria-label="Lesson navigation">
          <nav aria-label="On this page" className="sticky top-24">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">On this page</h2>
            {tocList}
          </nav>
        </aside>
      </div>
    </Page>
  );
}
