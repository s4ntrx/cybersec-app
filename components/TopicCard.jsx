import Link from "next/link";
import { Clock, FileCode2 } from "lucide-react";
import { accentOf } from "./CategoryIcon";
import StatusBadge from "./StatusBadge";
import { formatDate, identifiersOf } from "@/lib/content";

export default function TopicCard({ topic }) {
  const ids = identifiersOf(topic).filter((i) => i.kind !== "CAPEC").slice(0, 3);
  return (
    <Link
      href={`/c/${topic.category}/${topic.slug}/`}
      style={{ borderTopColor: accentOf(topic.category) }}
      className="group flex h-full flex-col gap-3 rounded-xl border border-t-2 border-line bg-surface p-5 transition duration-150 hover:-translate-y-0.5 hover:border-cyan/50 hover:shadow-lg hover:shadow-black/10"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-bold leading-snug text-strong group-hover:text-cyan">{topic.title}</h3>
        <StatusBadge status={topic.status} />
      </div>
      <p className="line-clamp-3 text-sm leading-relaxed text-muted">{topic.summary}</p>
      {ids.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Standards">
          {ids.map((item) => (
            <li key={item.id} className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-xs text-ink">{item.id}</li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex items-center justify-between gap-3 pt-2 text-xs text-muted">
        <span className="inline-flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5"><FileCode2 className="size-3.5" aria-hidden="true" />{topic.scripts.length}</span>
          {topic.readingMinutes && <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5" aria-hidden="true" />{topic.readingMinutes} min</span>}
        </span>
        <span>{topic.lastReviewed ? `Reviewed ${formatDate(topic.lastReviewed)}` : "Not yet reviewed"}</span>
      </div>
    </Link>
  );
}
