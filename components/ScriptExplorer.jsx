"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { card, cardLink, chip, field } from "@/lib/ui";

const kinds = [["all", "All"], ["detection", "Detection"], ["prevention", "Prevention"], ["other", "Other"]];

export default function ScriptExplorer({ rows }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => (kind === "all" || row.kind === kind) && (!needle || `${row.file} ${row.topic} ${row.category} ${row.summary}`.toLowerCase().includes(needle)));
  }, [rows, query, kind]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="script-filter" className="sr-only">Filter scripts</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input id="script-filter" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter by script, topic or description" className={`${field} !pl-9`} />
        </div>
        <div role="group" aria-label="Script type" className="flex gap-1 rounded-md border border-line bg-surface p-1">
          {kinds.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={kind === value} onClick={() => setKind(value)} className="rounded px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-canvas aria-pressed:bg-action aria-pressed:text-white">
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm text-subtle" aria-live="polite">{visible.length} of {rows.length} scripts</p>
      {visible.length === 0 ? (
        <p className={`${card} mt-4 p-6 text-sm text-muted`}>No scripts match. Try fewer words or switch the type filter.</p>
      ) : (
        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {visible.map((row) => (
            <li key={row.href}>
              <Link href={row.href} className={`${cardLink} group flex h-full flex-col gap-2 p-4`}>
                <span className="break-all font-mono text-sm font-semibold text-heading group-hover:text-brand">{row.file}</span>
                <span className="text-xs text-muted">{row.category} / {row.topic}</span>
                {row.summary && <span className="line-clamp-2 text-sm leading-relaxed text-muted">{row.summary}</span>}
                <span className="mt-auto flex flex-wrap gap-1.5 pt-1">
                  <span className={`${chip} capitalize`}>{row.kind}</span>
                  <span className={chip}>{row.lines} lines</span>
                  {row.needsPrivileges && <span className="rounded border border-warn/25 bg-warn-soft px-2 py-0.5 text-xs text-warn">may need admin rights</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
