import { notFound } from "next/navigation";
import Link from "next/link";
import CategoryIcon, { accentOf } from "@/components/CategoryIcon";
import ProseHtml from "@/components/ProseHtml";
import TopicCard from "@/components/TopicCard";
import { categories, getCategory, githubTreeUrl, topicsOf } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((category) => ({ category: category.slug }));

export async function generateMetadata({ params }) {
  const category = getCategory((await params).category);
  return category ? { title: category.title, description: category.summary, alternates: { canonical: `/c/${category.slug}/` } } : {};
}

export default async function CategoryPage({ params }) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const topics = topicsOf(category.slug);
  const accent = accentOf(category.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:text-cyan">Home</Link> <span aria-hidden="true">/</span> <span className="text-ink">{category.title}</span>
      </nav>

      <header className="mt-8 flex flex-col gap-6 rounded-2xl border border-line bg-surface p-8 sm:flex-row sm:items-start" style={{ borderTop: `3px solid ${accent}` }}>
        <span className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2" style={{ color: accent }}>
          <CategoryIcon slug={category.slug} className="size-8" />
        </span>
        <div>
          <p className="font-mono text-sm text-muted">Category {category.number}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-strong sm:text-4xl">{category.title}</h1>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">{category.summary}</p>
          <p className="mt-4 text-sm text-muted">{topics.length} topics, {category.scriptCount} scripts</p>
        </div>
      </header>

      <section aria-labelledby="topics-heading" className="mt-12">
        <h2 id="topics-heading" className="text-xl font-bold text-strong">Topics</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <li key={topic.slug}><TopicCard topic={topic} /></li>
          ))}
        </ul>
      </section>

      {category.html && (
        <details className="group mt-14 rounded-xl border border-line bg-surface">
          <summary className="cursor-pointer select-none px-6 py-4 font-bold text-strong">Read the full category guide</summary>
          <ProseHtml html={category.html} className="border-t border-line px-6 pb-8 pt-4" />
        </details>
      )}

      <p className="mt-8 text-sm text-muted">
        Source folder:{" "}
        <a href={githubTreeUrl(category.dirName)} className="text-cyan underline underline-offset-2" target="_blank" rel="noopener noreferrer">{category.dirName}</a>
      </p>
    </div>
  );
}
