import { getTopic } from "./content";

const definitions = [
  {
    id: "web-application",
    title: "Secure a web application",
    summary: "From injection to session handling and configuration.",
    topics: [
      ["web-application-security", "sql-injection"],
      ["web-application-security", "xss-attacks"],
      ["web-application-security", "csrf"],
      ["web-application-security", "session-hijacking"],
      ["web-application-security", "security-misconfig"],
    ],
  },
  {
    id: "social-engineering",
    title: "Understand how people get tricked",
    summary: "The human side of attacks, and the controls that help.",
    topics: [
      ["social-engineering", "phishing"],
      ["social-engineering", "pretexting"],
      ["social-engineering", "baiting"],
      ["social-engineering", "tailgating"],
    ],
  },
  {
    id: "cryptography",
    title: "Use cryptography correctly",
    summary: "Hashing, encryption, signatures and keeping keys safe.",
    topics: [
      ["cryptography", "hashing"],
      ["cryptography", "symmetric"],
      ["cryptography", "asymmetric"],
      ["cryptography", "digital-signatures"],
      ["cryptography", "key-management"],
    ],
  },
  {
    id: "incident-response",
    title: "Respond to an incident",
    summary: "Spot ransomware, collect evidence, contain, then learn from it.",
    topics: [
      ["malware-analysis", "ransomware"],
      ["incident-response", "forensics"],
      ["incident-response", "containment"],
      ["incident-response", "post-incident"],
    ],
  },
];

/** Reading paths resolved against the real topic data; unknown slugs are dropped so links never break. */
export const learningPaths = definitions.map((path) => {
  const resolved = path.topics.map(([category, slug]) => getTopic(category, slug)).filter(Boolean);
  return { ...path, topics: resolved, scriptCount: resolved.reduce((n, t) => n + t.scripts.length, 0) };
});
