import Link from "next/link";
import { btnPrimary, btnSecondary } from "@/lib/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-danger">Error 404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-heading">That page does not exist</h1>
      <p className="mt-4 text-subtle">It may have been renamed in the repository. Try the search or start from the overview.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className={btnPrimary}>Overview</Link>
        <Link href="/search/" className={btnSecondary}>Search</Link>
      </div>
    </div>
  );
}
