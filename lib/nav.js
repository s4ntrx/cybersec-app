import { categories, topics } from "./content";

export function buildNav() {
  const scriptTotal = topics.reduce((n, t) => n + t.scripts.length, 0);
  return [
    { type: "link", label: "Overview", href: "/", icon: "overview" },
    { type: "link", label: "All learning modules", href: "/modules/", icon: "modules", count: topics.length },
    { type: "label", label: "Categories" },
    ...categories.map((c) => ({ type: "link", label: c.title, href: `/c/${c.slug}/`, icon: c.slug, count: c.topics.length })),
    { type: "label", label: "Reference" },
    { type: "link", label: "Python Scripts", href: "/scripts/", icon: "scripts", count: scriptTotal },
    { type: "link", label: "Security Standards", href: "/standards/", icon: "standards" },
    { type: "link", label: "Rules of use", href: "/rules/", icon: "rules" },
  ];
}
