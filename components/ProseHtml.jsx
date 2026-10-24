"use client";

import { useEffect, useRef } from "react";

/**
 * Renders repository markdown (already converted to safe HTML at build time) and adds the interactive parts:
 * copy buttons on code blocks and Mermaid diagrams, which follow the light/dark theme.
 */
export default function ProseHtml({ html, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    root.querySelectorAll("pre").forEach((pre) => {
      if (pre.closest(".mermaid-block") || pre.querySelector(".copy-code")) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy-code";
      button.textContent = "Copy";
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(pre.querySelector("code").innerText);
          button.textContent = "Copied";
        } catch {
          button.textContent = "Copy failed";
        }
        setTimeout(() => { button.textContent = "Copy"; }, 1800);
      });
      pre.appendChild(button);
    });

    const blocks = root.querySelectorAll(".mermaid-block");
    if (!blocks.length) return undefined;
    let cancelled = false;

    async function draw() {
      const { default: mermaid } = await import("mermaid");
      const css = getComputedStyle(document.documentElement);
      const color = (name) => css.getPropertyValue(name).trim();
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
        themeVariables: {
          background: color("--surface"), primaryColor: color("--surface-2"), primaryTextColor: color("--strong"),
          primaryBorderColor: color("--cyan"), lineColor: color("--muted"), secondaryColor: color("--surface"),
          tertiaryColor: color("--surface"), textColor: color("--ink"), fontSize: "14px",
        },
      });
      let count = 0;
      for (const block of blocks) {
        if (cancelled) return;
        try {
          const { svg } = await mermaid.render(`diagram-${Date.now()}-${count++}`, block.dataset.diagram);
          block.querySelector("svg")?.remove();
          block.insertAdjacentHTML("afterbegin", svg);
          block.dataset.rendered = "true";
        } catch {
          /* leave the readable source in place */
        }
      }
    }

    draw();
    const observer = new MutationObserver(() => draw());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { cancelled = true; observer.disconnect(); };
  }, [html]);

  return <div ref={ref} className={`prose-guide ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
