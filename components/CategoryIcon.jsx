import { Bug, Globe, KeyRound, Network, ShieldCheck, Siren, Users } from "lucide-react";

const icons = {
  "network-security": Network,
  "web-application-security": Globe,
  "malware-analysis": Bug,
  "social-engineering": Users,
  cryptography: KeyRound,
  "incident-response": Siren,
};

/** One accent colour per category so readers can tell where they are at a glance (theme-aware CSS variables). */
const accents = {
  "network-security": "var(--cyan)",
  "web-application-security": "var(--green)",
  "malware-analysis": "var(--red)",
  "social-engineering": "var(--amber)",
  cryptography: "var(--sky)",
  "incident-response": "var(--orange)",
};

export const accentOf = (slug) => accents[slug] ?? "var(--cyan)";

export default function CategoryIcon({ slug, className = "size-5" }) {
  const Icon = icons[slug] ?? ShieldCheck;
  return <Icon className={className} aria-hidden="true" />;
}
