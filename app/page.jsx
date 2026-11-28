import Link from "next/link";
import { ArrowRight, Library, Search } from "lucide-react";
import CategoryIcon, { accentOf } from "@/components/CategoryIcon";
import TerminalDemo from "@/components/TerminalDemo";
import TopicCard from "@/components/TopicCard";
import { categories, recentlyReviewed, stats } from "@/lib/content";
import { learningPaths } from "@/lib/paths";

const heroBackdrop = {
  backgroundImage: "radial-gradient(48rem 24rem at 75% 0%, color-mix(in srgb, var(--cyan) 16%, transparent), transparent), linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
  backgroundSize: "auto, 44px 44px, 44px 44px",
  maskImage: "linear-gradient(to bottom, black 35%, transparent)",
};

export default function HomePage() {
  const totals = stats();
  const counters = [
    [totals.topics, "topics"],
    [totals.scripts, "scripts"],
    [totals.lines.toLocaleString("en"), "lines of code"],
    [totals.categories, "categories"],
  ];
  const paths = learningPaths();

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0" style={{ ...heroBackdrop, opacity: "var(--hero-grid)" }} aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:py-24 lg:grid-cols-[1.25fr_0.95fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-cyan">
              <span className="size-1.5 rounded-full bg-green" aria-hidden="true" /> Open-source security reference
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-strong sm:text-5xl lg:text-[3.4rem]">
              Understand cyber threats.<br />
              <span className="block text-cyan">Detect them.</span>
              <span className="block text-cyan">Stop them.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Every topic pairs a plain-language explanation with standards mappings and Python scripts you can read and run in a lab.
              This site is generated from the repository, so it always matches the code.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#start" className="inline-flex items-center gap-2 rounded-lg bg-cyan px-5 py-3 text-sm font-bold text-on-accent transition hover:opacity-90">
                Start learning <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/search/" className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-bold text-strong transition-colors hover:border-cyan/60 hover:text-cyan">
                <Search className="size-4" aria-hidden="true" /> Search the guide
              </Link>
            </div>
            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
              {counters.map(([value, label]) => (
                <div key={label}>
                  <dd className="text-2xl font-bold text-strong">{value}</dd>
                  <dt className="text-xs uppercase tracking-wider text-muted">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <TerminalDemo />
        </div>
      </section>

      {paths.length > 0 && (
        <section id="start" aria-labelledby="start-heading" className="mx-auto max-w-6xl px-4 pt-20">
          <h2 id="start-heading" className="text-2xl font-bold text-strong">Start here</h2>
          <p className="mt-2 max-w-2xl text-muted">Not sure where to begin? Follow a reading path. Each one lists topics in a sensible order.</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {paths.map((path) => (
              <li key={path.title} className="rounded-xl border border-line bg-surface p-6">
                <h3 className="text-lg font-bold text-strong">{path.title}</h3>
                <p className="mt-1 text-sm text-muted">{path.blurb}</p>
                <ol className="mt-5 space-y-1">
                  {path.steps.map((topic, index) => (
                    <li key={topic.slug}>
                      <Link href={`/c/${topic.category}/${topic.slug}/`} className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-surface-2">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-line font-mono text-xs text-cyan">{index + 1}</span>
                        <span className="flex-1 text-sm text-ink group-hover:text-strong">{topic.title}</span>
                        <ArrowRight className="size-3.5 text-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="categories" aria-labelledby="categories-heading" className="mx-auto max-w-6xl px-4 pt-20">
        <h2 id="categories-heading" className="text-2xl font-bold text-strong">Browse by category</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/c/${category.slug}/`}
                style={{ borderTopColor: accentOf(category.slug) }}
                className="group flex h-full flex-col gap-3 rounded-xl border border-t-2 border-line bg-surface p-6 transition duration-150 hover:-translate-y-0.5 hover:border-cyan/50 hover:shadow-lg hover:shadow-black/10"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-lg border border-line bg-surface-2" style={{ color: accentOf(category.slug) }}>
                    <CategoryIcon slug={category.slug} className="size-6" />
                  </span>
                  <span className="font-mono text-sm text-muted">{category.number}</span>
                </div>
                <h3 className="text-lg font-bold text-strong group-hover:text-cyan">{category.title}</h3>
                <p className="line-clamp-3 text-sm leading-relaxed text-muted">{category.summary}</p>
                <p className="mt-auto pt-2 text-xs text-muted">{category.topics.length} topics, {category.scriptCount} scripts</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="recent-heading" className="mx-auto max-w-6xl px-4 pt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="recent-heading" className="text-2xl font-bold text-strong">Recently reviewed</h2>
          <p className="text-sm text-muted">{totals.reviewed} of {totals.topics} topics carry a review date</p>
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {recentlyReviewed(6).map((topic) => (
            <li key={`${topic.category}/${topic.slug}`}><TopicCard topic={topic} /></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="standards-heading" className="mx-auto max-w-6xl px-4 pt-20">
        <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 id="standards-heading" className="flex items-center gap-2 text-xl font-bold text-strong">
              <Library className="size-5 text-cyan" aria-hidden="true" /> Browse by standard
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Look up a MITRE ATT&CK technique, CWE, CAPEC or OWASP category and see which topics and scripts cover it.
            </p>
          </div>
          <Link href="/standards/" className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-line bg-surface-2 px-5 py-3 text-sm font-bold text-strong transition-colors hover:border-cyan/60 hover:text-cyan">
            Open the index <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
