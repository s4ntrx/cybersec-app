"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggle() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: the choice just will not persist */
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" className="inline-flex size-9 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-cyan/60 hover:text-cyan">
      <Sun className="theme-icon-dark size-4" aria-hidden="true" />
      <Moon className="theme-icon-light size-4" aria-hidden="true" />
    </button>
  );
}
