import { Breadcrumb, Page } from "@/components/PageHeader";
import ScriptExplorer from "@/components/ScriptExplorer";
import { getCategory, stats, topics } from "@/lib/content";

export const metadata = {
  title: "Python scripts",
  description: "Every detection, prevention and lab script in the guide, with source code and run instructions.",
  alternates: { canonical: "/scripts/" },
};

export default function ScriptsPage() {
  const totals = stats();
  const rows = topics.flatMap((topic) =>
    topic.scripts.map((script) => ({
      href: `/c/${topic.category}/${topic.slug}/code/${script.slug}/`,
      file: script.file,
      kind: script.kind,
      lines: script.lines,
      summary: script.summary,
      needsPrivileges: script.needsPrivileges,
      topic: topic.title,
      category: getCategory(topic.category).title,
    })),
  );
  return (
    <Page>
      <Breadcrumb trail={[{ label: "Overview", href: "/" }, { label: "Python scripts" }]} />
      <header className="mt-5 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">Python scripts</h1>
        <p className="mt-3 leading-relaxed text-subtle">
          {totals.scripts} scripts and {totals.lines.toLocaleString("en")} lines of code. Open any script to read the highlighted source and copy its run commands. Run security tools only on systems you own or have written permission to test.
        </p>
      </header>
      <div className="mt-8"><ScriptExplorer rows={rows} /></div>
    </Page>
  );
}
