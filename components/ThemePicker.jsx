"use client";

import { Check, Palette } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { palettes } from "@/lib/palettes.mjs";

export function applyTheme(id) {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem("theme", id);
  } catch {
    /* private mode: the choice just will not persist */
  }
}

export function useCurrentTheme() {
  const [current, setCurrent] = useState(null);
  useEffect(() => {
    const read = () => setCurrent(document.documentElement.dataset.theme);
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);
  return current;
}

export function Swatch({ vars, className = "size-8" }) {
  return (
    <span className={`relative inline-block shrink-0 overflow-hidden rounded-md border border-line ${className}`} style={{ background: vars.bg }} aria-hidden="true">
      <span className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: vars["surface-2"] }} />
      <span className="absolute left-1 top-1 size-2 rounded-full" style={{ background: vars.cyan }} />
      <span className="absolute bottom-1 right-1 size-2 rounded-full" style={{ background: vars.green }} />
    </span>
  );
}

export default function ThemePicker() {
  const current = useCurrentTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => { if (!rootRef.current?.contains(event.target)) setOpen(false); };
    const onKey = (event) => { if (event.key === "Escape") { setOpen(false); buttonRef.current?.focus(); } };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-9 items-center gap-2 rounded-md border border-line px-2.5 text-sm text-ink transition-colors hover:border-cyan/60 hover:text-cyan"
      >
        <Palette className="size-4" aria-hidden="true" />
        <span className="hidden md:inline">{current ? palettes[current]?.name : "Theme"}</span>
        <span className="sr-only md:hidden">Choose a theme</span>
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-72 rounded-xl border border-line bg-surface p-2 shadow-2xl shadow-black/30">
          <p className="px-2 pb-1 pt-1.5 text-xs font-bold uppercase tracking-wider text-muted">Theme</p>
          <div role="radiogroup" aria-label="Colour theme" className="max-h-[70vh] overflow-y-auto">
            {Object.entries(palettes).map(([id, palette]) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={current === id}
                onClick={() => applyTheme(id)}
                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-surface-2"
              >
                <Swatch vars={palette.vars} />
                <span className="flex-1">
                  <span className="block text-sm font-bold text-strong">{palette.name}</span>
                  <span className="block text-xs text-muted">{palette.mode === "dark" ? "Dark" : "Light"}</span>
                </span>
                {current === id && <Check className="size-4 text-cyan" aria-hidden="true" />}
              </button>
            ))}
          </div>
          <Link href="/themes/" onClick={() => setOpen(false)} className="mt-1 block rounded-lg border-t border-line px-2 pb-2 pt-3 text-sm text-cyan underline underline-offset-2">
            Compare all themes side by side
          </Link>
        </div>
      )}
    </div>
  );
}
