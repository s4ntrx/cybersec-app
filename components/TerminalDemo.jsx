import Link from "next/link";
import { getScript } from "@/lib/content";

/** Real output of dns_spoof_detector.py run against a synthetic capture (a forged answer racing the real one). */
const lines = [
  { text: "$ python3 dns_spoof_detector.py -r capture.pcap", tone: "command" },
  { text: "[ALERT] CONFLICTING_ANSWERS: two different", tone: "alert" },
  { text: "        answers for 'bank.example':", tone: "alert" },
  { text: "        ['198.51.100.66'] vs ['203.0.113.5']", tone: "alert" },
  { text: "[*] 1 queries, 2 responses, 1 alert(s)", tone: "info" },
];
const tones = { command: "text-strong", alert: "text-red", info: "text-muted" };

export default function TerminalDemo() {
  const linked = getScript("network-security", "dns-spoofing", "dns_spoof_detector-py");
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-code-bg shadow-2xl shadow-black/20" style={{ background: "var(--code-bg)" }}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-3" aria-hidden="true">
        <span className="size-3 rounded-full bg-red/80" />
        <span className="size-3 rounded-full bg-amber/80" />
        <span className="size-3 rounded-full bg-green/80" />
      </div>
      <pre className="whitespace-pre-wrap break-words p-5 font-mono text-[0.8rem] leading-7" aria-label="Example terminal session">
        {lines.map((line) => <span key={line.text} className={`block ${tones[line.tone]}`}>{line.text}</span>)}
      </pre>
      <figcaption className="border-t border-line px-5 py-3 text-xs text-muted">
        Sample output.{" "}
        {linked ? <Link href="/c/network-security/dns-spoofing/code/dns_spoof_detector-py/" className="text-cyan underline underline-offset-2">Read the script</Link> : "Every script in the guide can be read in full."}
      </figcaption>
    </figure>
  );
}
