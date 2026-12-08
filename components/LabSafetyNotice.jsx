import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { labRules } from "@/lib/safety.mjs";

const panel = "rounded-lg border border-warn/25 bg-warn-soft";
const textLink = "font-medium text-brand-dark underline underline-offset-2";

export function LabSafetyNotice() {
  return (
    <section id="lab-safety" aria-labelledby="lab-safety-heading" className={`${panel} scroll-mt-24 p-5 sm:p-6`}>
      <h2 id="lab-safety-heading" className="flex items-center gap-2.5 text-lg font-semibold text-heading">
        <ShieldAlert className="size-5 shrink-0 text-warn" aria-hidden="true" />
        Lab-only exercise: read before you run anything
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink">
        This lab imitates ransomware behaviour. It is built for an isolated test environment, not for a work or personal computer.
      </p>
      <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
        {labRules.map((rule, index) => (
          <li key={rule.title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-warn/40 text-xs font-semibold text-warn">{index + 1}</span>
            <span><strong className="font-semibold text-heading">{rule.title}.</strong> {rule.text}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-ink">
        These rules add to the general <Link href="/rules/" className={textLink}>rules of use and disclaimer</Link>.
      </p>
    </section>
  );
}

export function LabScriptNotice({ categorySlug, topicSlug }) {
  return (
    <p className={`${panel} mt-3 flex items-start gap-3 p-4 text-sm text-ink`}>
      <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden="true" />
      <span>
        This script imitates ransomware. Run it only in a disposable virtual machine, on a folder created by generate_inventory.py.{" "}
        <Link href={`/c/${categorySlug}/${topicSlug}/#lab-safety`} className={textLink}>Read the lab safety rules</Link> before you run it.
      </span>
    </p>
  );
}
