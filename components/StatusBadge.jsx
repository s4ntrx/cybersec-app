const styles = {
  reviewed: "border-ok/25 bg-ok-soft text-ok",
  draft: "border-warn/25 bg-warn-soft text-warn",
  none: "border-line bg-canvas text-subtle",
};

export function statusKind(status) {
  if (/^reviewed/i.test(status)) return ["reviewed", "Reviewed"];
  if (/^draft/i.test(status)) return ["draft", "Draft"];
  if (/^no documentation/i.test(status)) return ["none", "No page yet"];
  return ["none", "Not reviewed"];
}

export default function StatusBadge({ status }) {
  const [kind, label] = statusKind(status);
  return <span className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold ${styles[kind]}`}>{label}</span>;
}
