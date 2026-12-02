import { ImageResponse } from "next/og";
import { emblemPath } from "@/lib/logo-paths";

export const alt = "S4NTRX Cybersecurity Academy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#142D4E", color: "#fff", padding: 80, alignItems: "center", gap: 64 }}>
        <svg width="260" height="262" viewBox="0 0 106 107">
          <path fill="#fff" fillRule="evenodd" d={emblemPath} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: 6 }}>S4NTRX</div>
          <div style={{ fontSize: 40, marginTop: 8, color: "#CBD5E1" }}>Cybersecurity Academy</div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#93B4E8" }}>Understand cyber threats. Detect them. Stop them.</div>
        </div>
      </div>
    ),
    size,
  );
}
