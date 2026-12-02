import { Breadcrumb, Page } from "@/components/PageHeader";
import SearchBox from "@/components/SearchBox";

export const metadata = { title: "Search", description: "Search every topic and script in the Cybersecurity Threats Guide." };

export default function SearchPage() {
  return (
    <Page narrow>
      <Breadcrumb trail={[{ label: "Overview", href: "/" }, { label: "Search" }]} />
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-heading">Search</h1>
      <p className="mb-8 mt-3 text-subtle">Searches topic text, script descriptions and standards IDs such as T1190 or CWE-89. It runs in your browser.</p>
      <SearchBox />
    </Page>
  );
}
