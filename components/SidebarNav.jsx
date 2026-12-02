"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import CategoryIcon from "./CategoryIcon";

const isActive = (pathname, href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export default function SidebarNav({ items, onNavigate }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Learning navigation">
      <ul className="space-y-0.5">
        {items.map((item) =>
          item.type === "label" ? (
            <li key={item.label} className="px-3 pb-1 pt-5 text-[0.7rem] font-semibold uppercase tracking-wider text-muted">{item.label}</li>
          ) : (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-canvas aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand-dark"
              >
                <CategoryIcon slug={item.icon} className="size-5 shrink-0 text-muted group-aria-[current=page]:text-brand" />
                <span className="flex-1">{item.label}</span>
                {item.count !== undefined && <span className="text-xs font-normal text-muted">{item.count}</span>}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
