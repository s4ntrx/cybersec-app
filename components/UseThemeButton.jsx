"use client";

import { Check } from "lucide-react";
import { applyTheme, useCurrentTheme } from "./ThemePicker";

export default function UseThemeButton({ id, name }) {
  const current = useCurrentTheme();
  const active = current === id;
  return (
    <button
      type="button"
      onClick={() => applyTheme(id)}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${active ? "border border-cyan text-cyan" : "bg-cyan text-on-accent hover:opacity-90"}`}
    >
      {active ? <><Check className="size-4" aria-hidden="true" /> Using {name}</> : `Use ${name}`}
    </button>
  );
}
