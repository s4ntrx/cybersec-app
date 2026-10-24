"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CategoryNav({ categories }) {
  const pathname = usePathname();
  const items = [...categories.map((c) => ({ href: `/c/${c.slug}/`, label: c.title, number: c.number })), { href: "/standards/", label: "Standards", number: null }];

  return (
    <nav aria-label="Categories" className="border-t border-line/70">
      <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 text-[0.8125rem]">
        {items.map((item) => {
          const active = pathname.startsWith(item.href.replace(/\/$/, ""));
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`block border-b-2 px-3 py-2.5 transition-colors ${active ? "border-cyan text-strong" : "border-transparent text-muted hover:text-strong"}`}
              >
                {item.number && <span className="mr-1.5 font-mono text-cyan">{item.number}</span>}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
