import { getTopic, topics } from "./content";

/** Curated reading orders. Topics that do not exist (renamed or removed in the repo) are skipped automatically. */
const definitions = [
  { title: "Secure a web application", blurb: "From injection to session handling and configuration.", slugs: ["sql-injection", "xss-attacks", "csrf", "session-hijacking", "security-misconfig"] },
  { title: "Understand how people get tricked", blurb: "The human side of attacks, and the controls that help.", slugs: ["phishing", "pretexting", "baiting", "tailgating"] },
  { title: "Use cryptography correctly", blurb: "Hashing, encryption, signatures and keeping keys safe.", slugs: ["hashing", "symmetric", "asymmetric", "digital-signatures", "key-management"] },
  { title: "Respond to an incident", blurb: "Spot ransomware, collect evidence, contain, then learn from it.", slugs: ["ransomware", "forensics", "containment", "post-incident"] },
];

export function learningPaths() {
  return definitions
    .map((path) => ({
      ...path,
      steps: path.slugs.map((slug) => topics.find((t) => t.slug === slug)).filter(Boolean).map((t) => getTopic(t.category, t.slug)),
    }))
    .filter((path) => path.steps.length >= 2);
}
