"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SidebarNav from "./SidebarNav";

export default function MobileNav({ items }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        className="-ml-2 inline-flex size-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-canvas lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
        <span className="sr-only">Open navigation</span>
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close navigation" tabIndex={-1} onClick={() => setOpen(false)} className="absolute inset-0 bg-navy/50" />
          <div id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Navigation" className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-surface">
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <span className="text-sm font-bold text-heading">Navigation</span>
              <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="inline-flex size-10 items-center justify-center rounded-md text-ink hover:bg-canvas">
                <X className="size-5" aria-hidden="true" />
                <span className="sr-only">Close navigation</span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4"><SidebarNav items={items} onNavigate={() => setOpen(false)} /></div>
          </div>
        </div>
      )}
    </>
  );
}
