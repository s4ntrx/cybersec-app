"use client";

import { Search } from "lucide-react";
import { useEffect, useRef } from "react";

export default function HeaderSearch() {
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target.tagName;
      if (event.key !== "/" || event.metaKey || event.ctrlKey || tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <form action="/search/" role="search" className="relative hidden w-full max-w-sm md:block">
      <label htmlFor="header-search" className="sr-only">Search the guide</label>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
      <input
        id="header-search"
        ref={inputRef}
        name="q"
        type="search"
        autoComplete="off"
        placeholder="Search topics, scripts, CWE or T-IDs"
        className="w-full rounded-md border border-line bg-canvas py-2 pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
      <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-line bg-surface px-1.5 text-[0.7rem] text-muted">/</kbd>
    </form>
  );
}
