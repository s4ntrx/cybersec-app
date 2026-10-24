"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SearchTrigger() {
  const router = useRouter();

  useEffect(() => {
    function onKey(event) {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable;
      if (((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") || (event.key === "/" && !typing)) {
        event.preventDefault();
        router.push("/search/");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <Link href="/search/" className="flex h-9 items-center gap-2 rounded-md border border-line bg-surface px-3 text-sm text-muted transition-colors hover:border-cyan/60 hover:text-ink sm:w-60">
      <Search className="size-4 shrink-0" aria-hidden="true" />
      <span className="hidden flex-1 sm:inline">Search the guide</span>
      <kbd className="hidden rounded border border-line px-1.5 font-mono text-[0.7rem] sm:inline">/</kbd>
      <span className="sr-only sm:hidden">Search</span>
    </Link>
  );
}
