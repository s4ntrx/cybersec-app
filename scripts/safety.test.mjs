import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { isLabPath, labPaths, labRules } from "../lib/safety.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const knowledge = JSON.parse(fs.readFileSync(path.join(root, "content", "knowledge.json"), "utf8"));

test("every lab path in lib/safety.mjs matches a topic and a script in the snapshot", () => {
  for (const prefix of labPaths) {
    const topic = knowledge.topics.find((t) => t.dir === prefix);
    assert.ok(topic, `no topic has dir ${prefix}; the lab warning would silently disappear`);
    assert.ok(topic.scripts.length > 0, `${prefix} has no scripts`);
    for (const script of topic.scripts) assert.ok(isLabPath(script.path), script.path);
  }
});

test("isLabPath matches the folder and its children but not look-alike folders", () => {
  const [prefix] = labPaths;
  assert.equal(isLabPath(prefix), true);
  assert.equal(isLabPath(`${prefix}/adversary-emulation/ransomware_emulator.py`), true);
  assert.equal(isLabPath(`${prefix}-other/x.py`), false);
  assert.equal(isLabPath("03-malware-analysis/ransomware/detection/file_monitor.py"), false);
});

test("lab rules are complete sentences with a title", () => {
  assert.ok(labRules.length >= 4);
  for (const rule of labRules) {
    assert.ok(rule.title.length > 3 && !rule.title.endsWith("."), rule.title);
    assert.ok(rule.text.endsWith("."), rule.title);
    assert.ok(!/\u2014/.test(rule.title + rule.text), `em dash in ${rule.title}`);
  }
});

test("the snapshot records the guide commit, not a deployment commit", () => {
  assert.match(knowledge.source.commit, /^[0-9a-f]{7,40}$/);
  assert.equal(knowledge.source.repo, "https://github.com/s4ntrx/Cybersecurity-Threats-Guide");
});
