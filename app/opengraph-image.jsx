import { ImageResponse } from "next/og";
import { stats } from "@/lib/content";

export const alt = "Cybersecurity Threats Guide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const totals = stats();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#05090d", color: "#f3fbff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#22d3ee", fontSize: 30, fontWeight: 700 }}>
          <svg width="52" height="52" viewBox="0 0 32 32"><path d="M16 4l10 4v7c0 6-4.2 10.2-10 12.5C10.200 25.200 6 21 6 15V8z" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round" /><path d="M11.500 16l3.500 3.500 6-7" fill="none" stroke="#34f5a8" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Open-source security reference
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>Cybersecurity</div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, color: "#22d3ee" }}>Threats Guide</div>
          <div style={{ fontSize: 32, color: "#8cabba", marginTop: 16 }}>Understand attacks. Detect them. Stop them.</div>
        </div>
        <div style={{ display: "flex", gap: 56, fontSize: 30, color: "#c7dbe6" }}>
          <span>{totals.topics} topics</span><span>{totals.scripts} scripts</span><span>{totals.categories} categories</span>
        </div>
      </div>
    ),
    size,
  );
}
