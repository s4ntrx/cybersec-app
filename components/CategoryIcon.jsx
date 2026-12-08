import { Code2, Home, LayoutGrid, Library, ShieldAlert, ShieldCheck } from "lucide-react";

const accent = { fill: "var(--color-brand)", fillOpacity: 0.2, stroke: "var(--color-brand)" };

/** Two-tone illustrated icons, one per category. Strokes follow the text colour, accents follow the brand colour. */
const art = {
  "network-security": (
    <>
      <path d="M24 24 24 9M24 24 10 36M24 24 38 36" />
      <circle cx="24" cy="24" r="7" {...accent} />
      <circle cx="24" cy="8" r="3.5" />
      <circle cx="9" cy="37" r="3.5" />
      <circle cx="39" cy="37" r="3.5" />
    </>
  ),
  "web-application-security": (
    <>
      <rect x="5" y="8" width="38" height="32" rx="4" />
      <path d="M5 17h38" />
      <circle cx="10.5" cy="12.5" r=".8" fill="currentColor" />
      <circle cx="15" cy="12.5" r=".8" fill="currentColor" />
      <rect x="18" y="26" width="12" height="9" rx="2" {...accent} />
      <path d="M20.5 26v-3a3.5 3.5 0 0 1 7 0v3" />
    </>
  ),
  "malware-analysis": (
    <>
      <ellipse cx="24" cy="29" rx="9" ry="12" {...accent} />
      <circle cx="24" cy="14" r="5" />
      <path d="M24 17v24M18 8l3 3M30 8l-3 3M15 24l-7-3M15 31H7M16 38l-6 4M33 24l7-3M33 31h8M32 38l6 4" />
    </>
  ),
  "social-engineering": (
    <>
      <circle cx="19" cy="20" r="6.5" {...accent} />
      <path d="M6 42c0-8 5.8-12.5 13-12.5S32 34 32 42" />
      <path d="M28 6h14a2.5 2.5 0 0 1 2.5 2.5v8A2.5 2.5 0 0 1 42 19h-6l-5 4.5V19h-3a2.5 2.5 0 0 1-2.5-2.5v-8A2.5 2.5 0 0 1 28 6Z" />
      <path d="M35 10.5v4" />
      <circle cx="35" cy="17" r=".6" fill="currentColor" />
    </>
  ),
  cryptography: (
    <>
      <circle cx="15" cy="24" r="9" {...accent} />
      <circle cx="15" cy="24" r="3" />
      <path d="M24 24h19M36 24v7M42 24v5" />
    </>
  ),
  "incident-response": (
    <>
      <path d="M14 33v-8a10 10 0 0 1 20 0v8" {...accent} />
      <rect x="9" y="33" width="30" height="7" rx="2.5" />
      <path d="M24 5v5M8 12l4 3.5M40 12l-4 3.5M20 25a4 4 0 0 1 4-4" />
    </>
  ),
};

const plain = { overview: Home, modules: LayoutGrid, scripts: Code2, standards: Library, rules: ShieldAlert };

export default function CategoryIcon({ slug, className = "size-5" }) {
  if (art[slug]) {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {art[slug]}
      </svg>
    );
  }
  const Icon = plain[slug] ?? ShieldCheck;
  return <Icon className={className} aria-hidden="true" />;
}
