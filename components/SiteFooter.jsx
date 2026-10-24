import Link from "next/link";
import { categories, formatDate, generatedAt, repoUrl, source } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="mt-28 border-t border-line bg-surface/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 text-sm text-muted md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="text-base font-bold text-strong">Cybersecurity Threats Guide <span className="font-normal text-muted">By S4NTRX.sec</span></p>
          <p className="max-w-sm leading-relaxed">Educational material for defenders. Only test systems you own or have written permission to test.</p>
          <p>
            <a href="https://github.com/s4ntrx" className="text-cyan underline underline-offset-2" target="_blank" rel="noopener noreferrer">github.com/s4ntrx</a>
          </p>
        </div>
        <nav aria-label="Footer categories">
          <p className="mb-3 font-bold text-strong">Categories</p>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category.slug}><Link href={`/c/${category.slug}/`} className="transition-colors hover:text-cyan">{category.title}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3">
          <p className="font-bold text-strong">About this site</p>
          <p className="leading-relaxed">
            Every page is generated from the files in the{" "}
            <a href={repoUrl} className="text-cyan underline underline-offset-2" target="_blank" rel="noopener noreferrer">GitHub repository</a>.
          </p>
          <p>
            Content built {formatDate(generatedAt)}
            {source.commit ? <> from commit <code className="font-mono text-ink">{source.commit}</code></> : null}.
          </p>
          <p>MIT licensed.</p>
        </div>
      </div>
    </footer>
  );
}
