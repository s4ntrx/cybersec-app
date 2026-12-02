import { Breadcrumb, Page, SectionHeading } from "@/components/PageHeader";
import TopicCard from "@/components/TopicCard";
import CategoryIcon from "@/components/CategoryIcon";
import Link from "next/link";
import { categories, stats, topicsOf } from "@/lib/content";

export const metadata = {
  title: "All learning modules",
  description: "Every topic in the guide, grouped by category.",
  alternates: { canonical: "/modules/" },
};

export default function ModulesPage() {
  const totals = stats();
  return (
    <Page>
      <Breadcrumb trail={[{ label: "Overview", href: "/" }, { label: "All learning modules" }]} />
      <header className="mt-5 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">All learning modules</h1>
        <p className="mt-3 leading-relaxed text-subtle">{totals.topics} topics across {totals.categories} categories, each with detection and prevention guidance and Python scripts for a lab.</p>
      </header>
      <div className="mt-10 space-y-12">
        {categories.map((category) => (
          <section key={category.slug} aria-labelledby={`m-${category.slug}`}>
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-md bg-brand-soft text-heading"><CategoryIcon slug={category.slug} /></span>
              <div className="flex-1"><SectionHeading id={`m-${category.slug}`} title={category.title} aside={`${category.topics.length} topics, ${category.scriptCount} scripts`} /></div>
            </div>
            <ul className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {topicsOf(category.slug).map((topic) => <li key={topic.slug}><TopicCard topic={topic} /></li>)}
            </ul>
            <p className="mt-4 text-sm"><Link href={`/c/${category.slug}/`} className="font-medium text-brand-dark hover:underline">Open the {category.title} overview</Link></p>
          </section>
        ))}
      </div>
    </Page>
  );
}
