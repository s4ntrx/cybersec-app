import { categories, getCategory, identifiersOf, standardsIndex, topics } from "./content";

const rules = [
  ["references", /^references?$/i],
  ["standards", /^standards mapping$/i],
  ["notice", /warning|legal notice/i],
  ["pitfalls", /mistakes/i],
  ["lab", /^(scripts in this topic|test it safely|code examples|tools & resources)$|analysis tools|common .*tools/i],
  ["detection", /detect|indicator|signature|scan patterns|ids\/ips/i],
  ["prevention", /prevent|best practices|hardening|defensive|for end users|for administrators|for firewall/i],
  ["example", /example|famil|known /i],
  ["intro", /^(what it is|description|overview)$/i],
];

const decode = (text) => text.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const classify = (title) => rules.find(([, pattern]) => pattern.test(title))?.[0] ?? "concept";

/** Splits a topic's rendered README into its top-level sections without altering any HTML. */
export function splitSections(html) {
  const parts = html.split(/(?=<h2 id=")/);
  const lead = parts[0].startsWith("<h2") ? "" : parts.shift();
  const sections = parts.flatMap((chunk) => {
    const match = chunk.match(/^<h2 id="([^"]+)">([\s\S]*?)<\/h2>/);
    if (!match) return [];
    const title = decode(match[2]);
    return [{ id: match[1], title, kind: classify(title), html: chunk }];
  });
  return { lead, sections };
}

/** Learning objectives are derived from the sections and data a lesson really has. */
export function objectivesOf(topic, sections) {
  const has = (kind) => sections.some((s) => s.kind === kind);
  const ids = identifiersOf(topic).filter((i) => i.kind !== "CAPEC");
  const list = [];
  if (has("intro")) list.push(`Explain what ${topic.title} is in your own words.`);
  if (has("concept")) list.push("Describe how the attack or technique works.");
  if (has("example")) list.push("Walk through a real-world example from start to finish.");
  if (has("detection")) list.push("Recognise it using the detection techniques in this lesson.");
  if (has("prevention")) list.push("Apply the prevention methods described here.");
  if (topic.scripts.length > 0) {
    list.push(`Read and run ${topic.scripts.length === 1 ? "the Python script" : `the ${topic.scripts.length} Python scripts`} in a lab you control.`);
  }
  if (ids.length > 0) list.push(`Relate the topic to ${ids.slice(0, 3).map((i) => i.id).join(", ")} in the standards.`);
  return list;
}

/** Lesson map steps: only stages this lesson actually contains. */
export function lessonMap(topic, sections, hasQuiz) {
  const first = (kind) => sections.find((s) => s.kind === kind);
  const steps = [
    ["Introduction", first("intro")?.id],
    ["How it works", first("concept")?.id],
    ["Real-world example", first("example")?.id],
    ["Detection", first("detection")?.id],
    ["Prevention", first("prevention")?.id],
    ["Python labs", topic.scripts.length > 0 ? "labs" : null],
    ["Knowledge check", hasQuiz ? "knowledge-check" : null],
  ];
  return steps.filter(([, id]) => id).map(([label, id]) => ({ label, href: `#${id}` }));
}

function seeded(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const shuffle = (items, rand) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

function makeQuestion(id, prompt, correct, distractors, explanation, rand) {
  const labelled = shuffle([correct, ...distractors], rand).map((text, i) => ({ id: "abcd"[i], text }));
  return { id, prompt, options: labelled, correctId: labelled.find((o) => o.text === correct).id, explanation };
}

/**
 * Reference check built only from facts in the data: category, standards mapping and script folders.
 * It tests where things live, not conceptual understanding.
 */
export function buildQuiz(topic) {
  const rand = seeded(`${topic.category}/${topic.slug}`);
  const category = getCategory(topic.category);
  const questions = [];

  const otherCategories = categories.filter((c) => c.slug !== topic.category).map((c) => c.title);
  questions.push(makeQuestion("category", `Which category is "${topic.title}" part of?`, category.title, shuffle(otherCategories, rand).slice(0, 3),
    `${topic.title} sits in the ${category.title} category.`, rand));

  const own = identifiersOf(topic);
  const ownIds = new Set(own.map((i) => i.id));
  const target = own.find((i) => i.kind !== "CAPEC");
  if (target) {
    const pool = standardsIndex().filter((i) => i.kind === target.kind && !ownIds.has(i.id)).map((i) => i.id);
    if (pool.length >= 3) {
      questions.push(makeQuestion("standard", `Which ${target.kind} identifier is listed in the standards mapping for "${topic.title}"?`, target.id,
        shuffle(pool, rand).slice(0, 3), `${topic.title} maps to ${own.map((i) => i.id).join(", ")}.`, rand));
    }
  }

  if (topic.scripts.length > 0) {
    const script = topic.scripts[Math.floor(rand() * topic.scripts.length)];
    const ownFiles = new Set(topic.scripts.map((s) => s.file));
    const others = [...new Set(topics.filter((t) => t.category !== topic.category).flatMap((t) => t.scripts.map((s) => s.file)))].filter((f) => !ownFiles.has(f));
    if (others.length >= 3) {
      questions.push(makeQuestion("script", `Which of these scripts belongs to the "${topic.title}" lesson?`, script.file, shuffle(others, rand).slice(0, 3),
        `${script.file} is in this topic's ${script.kind} folder.`, rand));
    }
    const typed = topic.scripts.filter((s) => s.kind === "detection" || s.kind === "prevention");
    if (typed.length > 0) {
      const pick = typed[Math.floor(rand() * typed.length)];
      const label = pick.kind === "detection" ? "Detection" : "Prevention";
      questions.push(makeQuestion("kind", `Is ${pick.file} a detection script or a prevention script?`, label, [label === "Detection" ? "Prevention" : "Detection"],
        `It is stored in this topic's ${pick.kind} folder.`, rand));
    }
  }
  return questions.length >= 2 ? questions : [];
}
