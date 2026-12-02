import Link from "next/link";
import { ArrowRight, Library, Search } from "lucide-react";
import CategoryIcon from "@/components/CategoryIcon";
import { SectionHeading } from "@/components/PageHeader";
import TopicCard from "@/components/TopicCard";
import { categories, recentlyReviewed, standardsIndex, stats } from "@/lib/content";
import { learningPaths } from "@/lib/paths";
import { btnPrimary, btnSecondary, card, cardLink, chip, field } from "@/lib/ui";

const searchSuggestions = ["SQL injection", "T1190", "phishing", "CWE-352"];
const sampleHref = "/c/network-security/dns-spoofing/code/dns_spoof_detector-py/";
const standardNotes = {
  "OWASP Top 10": "Web application risk categories",
  "MITRE ATT&CK": "Adversary tactics and techniques",
  CWE: "Common software weakness types",
  CAPEC: "Common attack patterns",
};

export default function HomePage() {
  const totals = stats();
  const counters = [
    ["Topics", totals.topics],
    ["Python scripts", totals.scripts],
    ["Lines of code", totals.lines.toLocaleString("en")],
    ["Categories", totals.categories],
  ];
  const standards = Object.entries(Object.groupBy(standardsIndex(), (item) => item.kind)).map(([kind, items]) => ({
    kind,
    count: items.length,
    topics: new Set(items.flatMap((i) => i.topics.map((t) => `${t.category}/${t.slug}`))).size,
    href: `/standards/#h-${kind.replace(/\W+/g, "-")}`,
  }));

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-16">
          <div>
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-heading sm:text-5xl">Understand cyber threats. Detect them. Stop them.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-subtle">
              Every topic pairs a plain-language explanation with standards mappings and Python scripts you can read and run in a lab.
              This site is generated from the repository, so it always matches the code.
            </p>
            <form action="/search/" role="search" className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <label htmlFor="hero-search" className="sr-only">Search the guide</label>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input id="hero-search" name="q" type="search" autoComplete="off" placeholder="Search topics, scripts, CWE or ATT&CK IDs" className={`${field} !py-3 !pl-9`} />
              </div>
              <button type="submit" className={`${btnPrimary} !py-3`}>Search</button>
            </form>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-subtle">
              Try
              {searchSuggestions.map((text) => (
                <Link key={text} href={`/search/?q=${encodeURIComponent(text)}`} className={`${chip} transition-colors hover:border-brand/50 hover:text-brand`}>{text}</Link>
              ))}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/modules/" className={btnPrimary}>Browse all modules <ArrowRight className="size-4" aria-hidden="true" /></Link>
              <Link href="#paths" className={btnSecondary}>Follow a learning path</Link>
            </div>
          </div>

          <figure className="overflow-hidden rounded-lg bg-navy-deep text-slate-200">
            <figcaption className="border-b border-white/10 px-5 py-3 text-xs font-medium uppercase tracking-wider text-slate-300">Sample script output</figcaption>
            <pre className="whitespace-pre-wrap break-words p-5 font-mono text-[0.8125rem] leading-relaxed">
              <span className="text-slate-400">$ </span>python3 dns_spoof_detector.py -r capture.pcap{"\n"}
              <span className="text-amber-300">[ALERT] CONFLICTING_ANSWERS</span>: two different answers for &apos;bank.example&apos;: [&apos;198.51.100.66&apos;] vs [&apos;203.0.113.5&apos;]{"\n"}
              <span className="text-sky-300">[*]</span> 1 queries, 2 responses, 1 alert(s)
            </pre>
            <p className="border-t border-white/10 px-5 py-3 text-sm">
              <Link href={sampleHref} className="inline-flex items-center gap-1.5 font-medium text-white underline-offset-4 hover:underline">Read the script <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
            </p>
          </figure>
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
          <dl className="grid grid-cols-2 divide-line rounded-lg border border-line bg-canvas sm:grid-cols-4 sm:divide-x">
            {counters.map(([label, value]) => (
              <div key={label} className="px-5 py-4">
                <dd className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">{value}</dd>
                <dt className="mt-0.5 text-sm text-subtle">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="categories" aria-labelledby="categories-heading" className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <SectionHeading id="categories-heading" title="Browse by category" aside="Six areas, each with lessons and labs" />
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link href={`/c/${category.slug}/`} className={`${cardLink} group flex h-full flex-col gap-3 p-6`}>
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-md bg-brand-soft text-heading"><CategoryIcon slug={category.slug} className="size-5" /></span>
                  <span className="text-sm font-semibold text-muted">{category.number}</span>
                </div>
                <h3 className="text-lg font-semibold text-heading group-hover:text-brand">{category.title}</h3>
                <p className="line-clamp-3 text-sm leading-relaxed text-muted">{category.summary}</p>
                <p className="mt-auto border-t border-line pt-3 text-xs text-muted">{category.topics.length} topics, {category.scriptCount} scripts</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="paths" aria-labelledby="paths-heading" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <SectionHeading id="paths-heading" title="Recommended learning paths" aside="Topics in a sensible reading order" />
        <ul className="mt-6 grid gap-4 lg:grid-cols-2">
          {learningPaths.map((path) => (
            <li key={path.id} className={`${card} flex flex-col p-6`}>
              <h3 className="text-lg font-semibold text-heading">{path.title}</h3>
              <p className="mt-1 text-sm text-muted">{path.summary}</p>
              <ol className="mt-5 space-y-2.5">
                {path.topics.map((topic, i) => (
                  <li key={`${topic.category}/${topic.slug}`} className="flex items-center gap-3 text-sm">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-canvas text-xs font-semibold text-subtle">{i + 1}</span>
                    <Link href={`/c/${topic.category}/${topic.slug}/`} className="font-medium text-ink transition-colors hover:text-brand">{topic.title}</Link>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
                <p className="text-xs text-muted">{path.topics.length} topics, {path.scriptCount} scripts</p>
                {path.topics[0] && (
                  <Link href={`/c/${path.topics[0].category}/${path.topics[0].slug}/`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark hover:underline">
                    Start this path <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="recent-heading" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <SectionHeading id="recent-heading" title="Recently updated lessons" aside={`${totals.reviewed} of ${totals.topics} topics carry a review date`} />
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recentlyReviewed(6).map((topic) => (
            <li key={`${topic.category}/${topic.slug}`}><TopicCard topic={topic} showCategory /></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="standards-heading" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className={`${card} grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.4fr]`}>
          <div className="space-y-4">
            <span className="flex size-10 items-center justify-center rounded-md bg-brand-soft text-brand"><Library className="size-5" aria-hidden="true" /></span>
            <h2 id="standards-heading" className="text-xl font-semibold tracking-tight text-heading sm:text-2xl">Security standards reference</h2>
            <p className="text-sm leading-relaxed text-muted">Look up a MITRE ATT&amp;CK technique, CWE, CAPEC or OWASP category and see which topics and scripts cover it.</p>
            <Link href="/standards/" className={btnPrimary}>Open the index <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {standards.map((item) => (
              <li key={item.kind}>
                <Link href={item.href} className="group block h-full rounded-md border border-line bg-canvas p-4 transition-colors hover:border-brand/50">
                  <p className="font-semibold text-heading group-hover:text-brand">{item.kind}</p>
                  <p className="mt-0.5 text-xs text-subtle">{standardNotes[item.kind]}</p>
                  <p className="mt-3 text-sm text-ink">{item.count} identifiers across {item.topics} topics</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
