import Link from "next/link";
import { Search } from "lucide-react";
import HeaderSearch from "./HeaderSearch";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import ThemeToggle from "./ThemeToggle";
import { repoUrl } from "@/lib/content";

const navLink = "rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-canvas hover:text-brand";

export default function SiteHeader({ navItems }) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-line bg-surface">
      <div className="flex h-full items-center gap-3 px-4 lg:px-6">
        <MobileNav items={navItems} />
        <Link href="/" className="shrink-0 rounded-md" aria-label="S4NTRX Cybersecurity Academy home"><Logo className="h-8 text-heading sm:h-9" /></Link>
        <div className="flex flex-1 justify-center px-2 lg:px-8"><HeaderSearch /></div>
        <nav aria-label="Main" className="ml-auto flex items-center gap-1 md:ml-0">
          <Link href="/search/" className={`${navLink} md:hidden`}>
            <Search className="size-5" aria-hidden="true" />
            <span className="sr-only">Search</span>
          </Link>
          <Link href="/modules/" className={`${navLink} hidden lg:block`}>Modules</Link>
          <Link href="/scripts/" className={`${navLink} hidden lg:block`}>Scripts</Link>
          <Link href="/standards/" className={`${navLink} hidden sm:block`}>Standards</Link>
          <a href={repoUrl} className={`${navLink} hidden sm:block`} target="_blank" rel="noopener noreferrer">GitHub</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
