import Link from "next/link";
import Logo from "./Logo";
import { categories, formatDate, generatedAt, repoUrl, source } from "@/lib/content";

const link = "text-slate-300 transition-colors hover:text-white";

export default function SiteFooter() {
  return (
    <footer className="mt-20 bg-navy text-sm text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="space-y-4">
          <Logo className="h-10 text-white" />
          <p className="max-w-xs leading-relaxed">
            Educational material for defenders. Only test systems you own or have written permission to test.{" "}
            <Link href="/rules/" className="text-white underline underline-offset-2">Read the rules of use</Link>.
          </p>
        </div>
        <nav aria-label="Footer learning links">
          <p className="mb-3 font-semibold text-white">Learn</p>
          <ul className="space-y-2">
            <li><Link href="/modules/" className={link}>All learning modules</Link></li>
            <li><Link href="/scripts/" className={link}>Python scripts</Link></li>
            <li><Link href="/standards/" className={link}>Security standards</Link></li>
            <li><Link href="/search/" className={link}>Search</Link></li>
            <li><Link href="/rules/" className={link}>Rules of use</Link></li>
          </ul>
        </nav>
        <nav aria-label="Footer categories">
          <p className="mb-3 font-semibold text-white">Categories</p>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category.slug}><Link href={`/c/${category.slug}/`} className={link}>{category.title}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3">
          <p className="font-semibold text-white">Source</p>
          <p>
            Every page is generated from the files in the{" "}
            <a href={repoUrl} className="text-white underline underline-offset-2" target="_blank" rel="noopener noreferrer">GitHub repository</a>.
          </p>
          <p>
            Content built {formatDate(generatedAt)}
            {source.commit ? <> from guide commit <a href={`${repoUrl}/commit/${source.commit}`} className="font-mono text-xs text-white underline underline-offset-2" target="_blank" rel="noopener noreferrer">{source.commit}</a></> : null}.
          </p>
          <p>MIT licensed. By S4NTRX.sec</p>
        </div>
      </div>
    </footer>
  );
}
