import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, FileCode2 } from "lucide-react";
import CategoryIcon from "@/components/CategoryIcon";
import { Breadcrumb, Page, SectionHeading } from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import { categories, formatDate, getCategory, githubTreeUrl, identifiersOf, topicsOf } from "@/lib/content";
import { btnPrimary, btnSecondary, card, cardLink, chip } from "@/lib/ui";

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((category) => ({ category: category.slug }));

export async function generateMetadata({ params }) {
  const category = getCategory((await params).category);
  return category ? { title: category.title, description: category.summary, alternates: { canonical: `/c/${category.slug}/` } } : {};
}

const countKind = (topic, kind) => topic.scripts.filter((s) => s.kind === kind).length;

export default async function CategoryPage({ params }) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  const topics = topicsOf(category.slug);
  const scripts = topics.flatMap((topic) => topic.scripts.map((script) => ({ ...script, topic })));
  const lines = scripts.reduce((sum, s) => sum + s.lines, 0);
  const reviewed = topics.filter((t) => t.lastReviewed).length;
  const standards = [...new Map(topics.flatMap((t) => identifiersOf(t)).map((i) => [i.id, i])).values()];

  const index = categories.findIndex((c) => c.slug === category.slug);
  const previous = categories[index - 1];
  const next = categories[index + 1];
  const first = topics[0];

  const facts = [["Lessons", topics.length], ["Python scripts", scripts.length], ["Lines of code", lines.toLocaleString("en")], ["With review date", `${reviewed} of ${topics.length}`]];

  return (
    <Page>
      <Breadcrumb trail={[{ label: "Overview", href: "/" }, { label: category.title }]} />

      <header className={`${card} mt-5 p-6 sm:p-8`}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <span className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-heading"><CategoryIcon slug={category.slug} className="size-12" /></span>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">{category.title}</h1>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted">{category.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {first && <Link href={`/c/${category.slug}/${first.slug}/`} className={btnPrimary}>Start with {first.title} <ArrowRight className="size-4" aria-hidden="true" /></Link>}
              <Link href="/scripts/" className={btnSecondary}>Browse all scripts</Link>
            </div>
          </div>
        </div>
        <dl className="mt-8 grid grid-cols-2 divide-line rounded-lg border border-line bg-canvas sm:grid-cols-4 sm:divide-x">
          {facts.map(([label, value]) => (
            <div key={label} className="px-5 py-4">
              <dd className="text-xl font-bold tracking-tight text-heading">{value}</dd>
              <dt className="mt-0.5 text-sm text-subtle">{label}</dt>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="lessons-heading">
            <SectionHeading id="lessons-heading" title="Lessons" aside="Read in order, or jump to any topic" />
            <ol className="mt-5 space-y-3">
              {topics.map((topic, i) => {
                const ids = identifiersOf(topic).filter((x) => x.kind !== "CAPEC").slice(0, 4);
                return (
                  <li key={topic.slug}>
                    <Link href={`/c/${category.slug}/${topic.slug}/`} className={`${cardLink} group flex gap-4 p-5`}>
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-canvas text-sm font-semibold text-subtle group-hover:bg-brand-soft group-hover:text-brand">{i + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="text-base font-semibold text-heading group-hover:text-brand">{topic.title}</span>
                          <StatusBadge status={topic.status} />
                        </span>
                        {topic.summary && <span className="mt-1.5 line-clamp-2 block text-sm leading-relaxed text-muted">{topic.summary}</span>}
                        {ids.length > 0 && (
                          <span className="mt-3 flex flex-wrap gap-1.5">{ids.map((x) => <span key={x.id} className={chip}>{x.id}</span>)}</span>
                        )}
                        <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                          <span className="inline-flex items-center gap-1.5"><FileCode2 className="size-3.5" aria-hidden="true" />{countKind(topic, "detection")} detection, {countKind(topic, "prevention")} prevention{countKind(topic, "other") > 0 ? `, ${countKind(topic, "other")} other` : ""}</span>
                          <span>{topic.lastReviewed ? `Reviewed ${formatDate(topic.lastReviewed)}` : "Not yet reviewed"}</span>
                        </span>
                      </span>
                      <ArrowRight className="mt-2 hidden size-4 shrink-0 text-muted group-hover:text-brand sm:block" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>

          {scripts.length > 0 && (
            <section aria-labelledby="scripts-heading">
              <SectionHeading id="scripts-heading" title="Python scripts in this category" aside={`${scripts.length} scripts`} />
              <ul className={`${card} mt-5 divide-y divide-line`}>
                {scripts.map((script) => (
                  <li key={script.path}>
                    <Link href={`/c/${category.slug}/${script.topic.slug}/code/${script.slug}/`} className="group flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 transition-colors hover:bg-canvas">
                      <span className="break-all font-mono text-sm font-semibold text-heading group-hover:text-brand">{script.file}</span>
                      <span className="text-xs text-muted">{script.topic.title}</span>
                      <span className="ml-auto flex gap-1.5">
                        <span className={`${chip} capitalize`}>{script.kind}</span>
                        <span className={chip}>{script.lines} lines</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {category.html && (
            <details className={card}>
              <summary className="cursor-pointer select-none px-6 py-4 font-semibold text-heading">Read the full category guide</summary>
              <div className="prose-guide border-t border-line px-6 pb-6 pt-5" dangerouslySetInnerHTML={{ __html: category.html }} />
            </details>
          )}

          <nav aria-label="Other categories" className="grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link href={`/c/${previous.slug}/`} className={`${cardLink} group flex items-center gap-4 p-4`}>
                <ArrowLeft className="size-4 text-muted" aria-hidden="true" />
                <span><span className="block text-xs text-muted">Previous category</span><span className="font-semibold text-heading group-hover:text-brand">{previous.title}</span></span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/c/${next.slug}/`} className={`${cardLink} group flex items-center justify-end gap-4 p-4 text-right`}>
                <span><span className="block text-xs text-muted">Next category</span><span className="font-semibold text-heading group-hover:text-brand">{next.title}</span></span>
                <ArrowRight className="size-4 text-muted" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </div>

        <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start" aria-label="Category details">
          {standards.length > 0 && (
            <section className={`${card} p-5`} aria-labelledby="std-heading">
              <h2 id="std-heading" className="text-sm font-semibold text-heading">Standards covered</h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {standards.map((item) => (
                  <li key={item.id}>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" title={`${item.kind} reference`} className={`${chip} inline-block transition-colors hover:border-brand/50 hover:text-brand`}>{item.id}</a>
                  </li>
                ))}
              </ul>
              <Link href="/standards/" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-dark hover:underline">Open the standards index <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
            </section>
          )}
          <section className={`${card} p-5`} aria-labelledby="cats-heading">
            <h2 id="cats-heading" className="text-sm font-semibold text-heading">All categories</h2>
            <ul className="mt-3 space-y-1">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/c/${c.slug}/`} aria-current={c.slug === category.slug ? "page" : undefined} className="flex items-center gap-3 rounded-md px-2 py-1.5 text-sm text-ink transition-colors hover:bg-canvas aria-[current=page]:bg-brand-soft aria-[current=page]:font-semibold">
                    <CategoryIcon slug={c.slug} className="size-5 shrink-0" /> {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <p className="text-sm text-subtle">
            Source folder:{" "}
            <a href={githubTreeUrl(category.dirName)} className="inline-flex items-center gap-1 font-medium text-brand-dark underline underline-offset-2" target="_blank" rel="noopener noreferrer">{category.dirName} <ExternalLink className="size-3" aria-hidden="true" /></a>
          </p>
        </aside>
      </div>
    </Page>
  );
}
