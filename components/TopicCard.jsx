import Link from "next/link";
import { FileCode2 } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { cardLink, chip } from "@/lib/ui";
import { formatDate, getCategory, identifiersOf } from "@/lib/content";

export default function TopicCard({ topic, showCategory = false }) {
  const ids = identifiersOf(topic).filter((i) => i.kind !== "CAPEC").slice(0, 3);
  return (
    <Link href={`/c/${topic.category}/${topic.slug}/`} className={`${cardLink} group flex h-full flex-col gap-3 p-5`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          {showCategory && <p className="mb-1 text-xs font-medium text-muted">{getCategory(topic.category)?.title}</p>}
          <h3 className="text-base font-semibold text-heading group-hover:text-brand">{topic.title}</h3>
        </div>
        <StatusBadge status={topic.status} />
      </div>
      <p className="line-clamp-3 text-sm leading-relaxed text-muted">{topic.summary}</p>
      {ids.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Standards">
          {ids.map((item) => <li key={item.id} className={chip}>{item.id}</li>)}
        </ul>
      )}
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <FileCode2 className="size-3.5" aria-hidden="true" />
          {topic.scripts.length} {topic.scripts.length === 1 ? "script" : "scripts"}
        </span>
        <span>{topic.lastReviewed ? `Reviewed ${formatDate(topic.lastReviewed)}` : "Not yet reviewed"}</span>
      </div>
    </Link>
  );
}
