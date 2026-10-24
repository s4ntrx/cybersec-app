const styles = {
  reviewed: "border-green/40 bg-green/10 text-green",
  draft: "border-amber/40 bg-amber/10 text-amber",
  none: "border-line text-muted",
};

export function statusKind(status) {
  if (/^reviewed/i.test(status)) return ["reviewed", "Reviewed"];
  if (/^draft/i.test(status)) return ["draft", "Draft"];
  if (/^no documentation/i.test(status)) return ["none", "No page yet"];
  return ["none", "Not reviewed"];
}

export default function StatusBadge({ status }) {
  const [kind, label] = statusKind(status);
  return <span className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider ${styles[kind]}`}>{label}</span>;
}
