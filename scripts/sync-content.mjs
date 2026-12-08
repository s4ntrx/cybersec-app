/**
 * Refreshes content/knowledge.json from the latest main branch of the guide repository.
 * This app deploys without the guide folders, so the committed snapshot is what the site shows.
 * Run `npm run sync`, review the diff, then commit content/knowledge.json.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const guideDir = path.join(appRoot, ".guide");
const guideUrl = "https://github.com/s4ntrx/Cybersecurity-Threats-Guide.git";
const run = (command, args, options = {}) => execFileSync(command, args, { stdio: "inherit", ...options });

if (fs.existsSync(path.join(guideDir, ".git"))) {
  run("git", ["-C", guideDir, "fetch", "--depth", "1", "origin", "main"]);
  run("git", ["-C", guideDir, "reset", "--hard", "origin/main"]);
} else {
  run("git", ["clone", "--depth", "1", "--branch", "main", guideUrl, guideDir]);
}

run("node", [path.join(appRoot, "scripts", "build-content.mjs")], { env: { ...process.env, CONTENT_REPO_ROOT: guideDir } });
