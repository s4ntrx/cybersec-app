import Link from "next/link";

export function Breadcrumb({ trail }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-subtle">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? <Link href={item.href} className="transition-colors hover:text-brand">{item.label}</Link> : <span className="text-ink" aria-current="page">{item.label}</span>}
            {i < trail.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Page({ children, narrow = false }) {
  return <div className={`mx-auto px-4 py-8 sm:px-6 lg:py-10 ${narrow ? "max-w-4xl" : "max-w-6xl"}`}>{children}</div>;
}

export function SectionHeading({ id, title, aside }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <h2 id={id} className="text-xl font-semibold tracking-tight text-heading sm:text-2xl">{title}</h2>
      {aside && <p className="text-sm text-subtle">{aside}</p>}
    </div>
  );
}
