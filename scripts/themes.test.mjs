import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { DEFAULT_THEME_ID, contrast, contrastChecks, palettes } from "../lib/palettes.mjs";
import { themesCss } from "./generate-themes.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const reference = Object.keys(palettes[DEFAULT_THEME_ID].vars).sort();

test("the default theme exists and every palette defines exactly the same tokens", () => {
  assert.ok(palettes[DEFAULT_THEME_ID]);
  for (const [id, palette] of Object.entries(palettes)) assert.deepEqual(Object.keys(palette.vars).sort(), reference, id);
});

test("every colour is a six-digit hex value", () => {
  for (const [id, palette] of Object.entries(palettes)) {
    for (const [token, value] of Object.entries(palette.vars)) {
      if (/^font-|^hero-grid$/.test(token)) continue;
      assert.match(value, /^#[0-9a-f]{6}$/i, `${id}.${token}`);
    }
  }
});

for (const [id, palette] of Object.entries(palettes)) {
  test(`${id}: every text pairing meets its WCAG contrast target`, () => {
    for (const [foreground, background, minimum, purpose] of contrastChecks) {
      const ratio = contrast(palette.vars[foreground], palette.vars[background]);
      assert.ok(ratio >= minimum, `${id}: ${purpose} (${foreground} on ${background}) is ${ratio.toFixed(2)}:1, needs ${minimum}:1`);
    }
  });
}

test("app/themes.css is up to date with lib/palettes.mjs (run `npm run themes`)", () => {
  assert.equal(fs.readFileSync(path.join(root, "app", "themes.css"), "utf8"), themesCss());
});
