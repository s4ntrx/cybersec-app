"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { btnSecondary } from "@/lib/ui";

export default function CopyButton({ text, label = "Copy", dark = false }) {
  const [state, setState] = useState("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  }

  const Icon = state === "copied" ? Check : Copy;
  const tone = dark ? "border-white/20 bg-transparent text-slate-200 hover:border-white/50 hover:text-white" : "";
  return (
    <button type="button" onClick={copy} className={`${btnSecondary} !px-2.5 !py-1.5 !text-xs ${tone}`}>
      <Icon className="size-3.5" aria-hidden="true" />
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : label}</span>
    </button>
  );
}
