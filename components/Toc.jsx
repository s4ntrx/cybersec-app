"use client";

import { useEffect, useState } from "react";

export default function Toc({ entries }) {
  const [active, setActive] = useState(entries[0]?.id);

  useEffect(() => {
    const headings = entries.map((e) => document.getElementById(e.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (items) => {
        const visible = items.filter((i) => i.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -65% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [entries]);

  return (
    <nav aria-label="On this page">
      <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">On this page</h2>
      <ul className="space-y-0.5 border-l border-line text-sm">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              aria-current={active === entry.id ? "location" : undefined}
              className={`-ml-px block border-l-2 py-1 pl-3 transition-colors ${active === entry.id ? "border-cyan text-strong" : "border-transparent text-muted hover:text-strong"}`}
            >
              {entry.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
