"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import MiniSearch from "minisearch";
import { FileCode2, FileText, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchOptions } from "@/lib/search-options.mjs";

const suggestions = ["SQL injection", "T1190", "phishing", "key rotation", "CWE-352", "ransomware backup"];
const tabs = [["all", "All"], ["Topic", "Topics"], ["Script", "Scripts"]];

export default function SearchBox() {
  const router = useRouter();
  const [index, setIndex] = useState(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q");
    if (initial) setQuery(initial);
    inputRef.current?.focus();
    fetch("/search-index.json")
      .then((response) => (response.ok ? response.text() : Promise.reject(new Error(String(response.status)))))
      .then((json) => setIndex(MiniSearch.loadJSON(json, searchOptions)))
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [query]);

  const all = useMemo(() => (index && query.trim().length > 1 ? index.search(query.trim()).slice(0, 60) : []), [index, query]);
  const counts = { all: all.length, Topic: all.filter((r) => r.kind === "Topic").length, Script: all.filter((r) => r.kind === "Script").length };
  const results = kind === "all" ? all : all.filter((r) => r.kind === kind);

  function focusResult(offset, current) {
    const links = [...(listRef.current?.querySelectorAll("a") ?? [])];
    const target = links[Math.max(0, Math.min(links.length - 1, current + offset))];
    if (target) target.focus();
    else inputRef.current?.focus();
  }

  function onInputKey(event) {
    if (event.key === "ArrowDown") { event.preventDefault(); focusResult(0, 0); }
    if (event.key === "Enter" && results[0]) router.push(results[0].url);
  }

  function onListKey(event) {
    const links = [...listRef.current.querySelectorAll("a")];
    const current = links.indexOf(document.activeElement);
    if (event.key === "ArrowDown") { event.preventDefault(); focusResult(1, current); }
    if (event.key === "ArrowUp") { event.preventDefault(); if (current <= 0) inputRef.current?.focus(); else focusResult(-1, current); }
  }

  return (
    <div>
      <label htmlFor="site-search" className="sr-only">Search topics and scripts</label>
      <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 shadow-lg shadow-black/5 focus-within:border-cyan">
        <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
        <input
          id="site-search"
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onInputKey}
          placeholder="Search topics, scripts, CWE or ATT&CK IDs"
          autoComplete="off"
          className="w-full bg-transparent py-4 text-lg text-strong placeholder:text-muted focus:outline-none"
        />
      </div>

      <div className="mt-6" aria-live="polite">
        {error && <p className="text-sm text-red">The search index could not be loaded. Refresh the page to try again.</p>}
        {!error && !index && <p className="text-sm text-muted">Loading the search index...</p>}
        {index && query.trim().length <= 1 && (
          <div className="space-y-3">
            <p className="text-sm text-muted">Try one of these:</p>
            <ul className="flex flex-wrap gap-2">
              {suggestions.map((text) => (
                <li key={text}>
                  <button type="button" onClick={() => setQuery(text)} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-ink transition-colors hover:border-cyan/60 hover:text-cyan">
                    {text}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {index && query.trim().length > 1 && (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div role="tablist" aria-label="Result type" className="flex gap-1 rounded-lg border border-line bg-surface p-1">
                {tabs.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={kind === value}
                    onClick={() => setKind(value)}
                    className={`rounded-md px-3 py-1.5 text-sm transition-colors ${kind === value ? "bg-cyan font-bold text-on-accent" : "text-muted hover:text-strong"}`}
                  >
                    {label} <span className="font-mono text-xs opacity-80">{counts[value]}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted">Arrow keys move through results, Enter opens the first.</p>
            </div>
            {results.length === 0 && <p className="text-sm text-muted">No matches. Try fewer or different words.</p>}
            <ul ref={listRef} onKeyDown={onListKey} className="space-y-3">
              {results.map((result) => {
                const Icon = result.kind === "Script" ? FileCode2 : FileText;
                return (
                  <li key={result.id}>
                    <Link href={result.url} className="flex gap-4 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-cyan/60 focus-visible:border-cyan">
                      <Icon className="mt-0.5 size-5 shrink-0 text-cyan" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-x-3 text-xs text-muted">
                          <span className="font-bold uppercase tracking-wider text-cyan">{result.kind}</span>
                          <span>{result.category}</span>
                        </span>
                        <span className={`mt-1 block font-bold text-strong ${result.kind === "Script" ? "break-all font-mono text-sm" : ""}`}>{result.title}</span>
                        {result.summary && <span className="mt-1 line-clamp-2 block text-sm text-muted">{result.summary}</span>}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
