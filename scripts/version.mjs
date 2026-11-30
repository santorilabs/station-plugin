// Keeps every manifest on the version in the VERSION file.
//
//   node scripts/version.mjs sync    write VERSION into every manifest
//   node scripts/version.mjs check   exit 1 if any manifest differs
//
// Each file keeps its own formatting: only the "version" value changes.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

export const MANIFESTS = [
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  ".grok-plugin/plugin.json",
  "gemini-extension.json",
];

const VERSION_FIELD = /"version"\s*:\s*"([^"]*)"/;
const SEMVER = /^\d+\.\d+\.\d+$/;

export function sourceVersion() {
  const version = readFileSync(join(root, "VERSION"), "utf8").trim();
  if (!SEMVER.test(version)) throw new Error(`VERSION must be like 1.2.3, not "${version}".`);
  return version;
}

function versionIn(text, file) {
  const found = text.match(VERSION_FIELD);
  if (!found) throw new Error(`${file} has no "version" field.`);
  return found[1];
}

function sync(version) {
  for (const file of MANIFESTS) {
    const path = join(root, file);
    const text = readFileSync(path, "utf8");
    const before = versionIn(text, file);
    if (before === version) continue;
    writeFileSync(path, text.replace(VERSION_FIELD, `"version": "${version}"`));
    console.log(`${file}: ${before} -> ${version}`);
  }
}

function check(version) {
  const wrong = MANIFESTS.map((file) => [file, versionIn(readFileSync(join(root, file), "utf8"), file)]).filter(([, found]) => found !== version);
  for (const [file, found] of wrong) console.error(`${file} says ${found}, VERSION says ${version}.`);
  if (wrong.length) {
    console.error("Run: node scripts/version.mjs sync");
    process.exit(1);
  }
  console.log(`All ${MANIFESTS.length} manifests are on ${version}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mode = process.argv[2];
  const version = sourceVersion();
  if (mode === "sync") sync(version);
  else if (mode === "check") check(version);
  else {
    console.error("Usage: node scripts/version.mjs sync|check");
    process.exit(2);
  }
}
