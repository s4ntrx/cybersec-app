import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-28 text-center">
      <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-red">Error 404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-strong sm:text-5xl">That page does not exist</h1>
      <p className="mt-4 text-lg text-muted">It may have been renamed in the repository. Try the search, or start from the home page.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="rounded-lg bg-cyan px-5 py-3 text-sm font-bold text-on-accent transition hover:opacity-90">Home</Link>
        <Link href="/search/" className="rounded-lg border border-line bg-surface px-5 py-3 text-sm font-bold text-strong transition-colors hover:border-cyan/60">Search</Link>
      </div>
    </div>
  );
}
