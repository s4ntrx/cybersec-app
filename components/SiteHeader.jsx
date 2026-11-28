import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import CategoryNav from "./CategoryNav";
import SearchTrigger from "./SearchTrigger";
import ThemePicker from "./ThemePicker";
import { categories, repoUrl } from "@/lib/content";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-strong">
          <ShieldCheck className="size-6 text-cyan" aria-hidden="true" />
          <span className="hidden sm:inline">Cybersecurity Threats Guide</span>
          <span className="sm:hidden">Threats Guide</span>
        </Link>
        <div className="flex items-center gap-2">
          <SearchTrigger />
          <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="hidden h-9 items-center rounded-md px-3 text-sm text-ink transition-colors hover:text-cyan sm:inline-flex">GitHub</a>
          <ThemePicker />
        </div>
      </div>
      <CategoryNav categories={categories.map(({ slug, title, number }) => ({ slug, title, number }))} />
    </header>
  );
}
