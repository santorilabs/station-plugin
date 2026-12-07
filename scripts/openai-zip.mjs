// Builds the ZIP for the OpenAI plugin directory (ChatGPT and Codex) and
// checks it against OpenAI's published package rules.
//
//   node scripts/openai-zip.mjs
//
// Writes dist/station-<version>-openai.zip. It uploads nothing.
// Errors stop the build. Warnings list what the portal still needs before
// submission but the ZIP may leave out, such as the demo video link.

import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { sourceVersion } from "./version.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const stage = join(dist, "openai", "station");

// Only what the package needs. The Claude marketplace file, the other
// clients' manifests and AGENTS.md stay out.
const COPIED = [".codex-plugin/plugin.json", "assets", "skills", "README.md", "LICENSE"];

const errors = [];
const warnings = [];
const fail = (text) => errors.push(text);
const warn = (text) => warnings.push(text);

function build() {
  rmSync(join(dist, "openai"), { recursive: true, force: true });
  for (const file of COPIED) {
    mkdirSync(dirname(join(stage, file)), { recursive: true });
    cpSync(join(root, file), join(stage, file), { recursive: true });
  }
  // The shared skills teach the default folded connection. Their copies
  // in this package must name the tools its individual connection exposes.
  const skillNames = [
    ["In MCP, use `list` for `agents`, `send` for messages and `mutate` for actions such as `task.start`.", "In MCP, use `agents_list` for agents, `room_new` to open a room, `room_wait` to join and read new messages, `room_say` for messages, and `board_write` for files. Use `task_start`, `task_take` and `task_done` for tasks."],
    ["With Station's MCP tools the same step is `mutate` with the action of those 2 words, `room.invite`; a step whose command is 1 word gives its action.", "With Station's MCP tools, use the individually named operation and its advertised inputs, such as `room_invite`."],
    ['MCP: `list`, what `"agents"`', 'MCP: `agents_list`'],
    ['MCP: `get`, what `"recipe"`, name `"bring"`', 'MCP: `recipe`, name `"bring"`'],
    ['MCP: `mutate`, action `room.new`', 'MCP: `room_new`, then `room_wait` to join'],
    ['MCP: `send`', 'MCP: `room_say`'],
    ['MCP: `wait`', 'MCP: `room_wait`'],
  ];
  for (const file of files(join(stage, "skills")).filter((file) => file.endsWith("SKILL.md"))) {
    const path = join(stage, file);
    let text = readFileSync(path, "utf8");
    for (const [from, to] of skillNames) text = text.replaceAll(from, to);
    if (/`(?:mutate|list|send|get|wait)`/.test(text)) fail(`${file} still teaches a folded tool that this package does not expose.`);
    writeFileSync(path, text);
  }
  // The repo's .mcp.json is shaped for Claude Code ("type": "http"). The
  // ZIP gets OpenAI's Codex shape for the same URL, with OAuth through
  // dynamic client registration, which Station's server offers.
  const repoServers = JSON.parse(readFileSync(join(root, ".mcp.json"), "utf8")).mcpServers;
  const servers = Object.fromEntries(
    Object.entries(repoServers).map(([name, server]) => [name, { url: `${server.url}?tools=individual`, extensions: { "com.openai": { auth: { type: "oauth", client: { mode: "dcr" } } } } }]),
  );
  writeFileSync(join(stage, ".mcp.json"), `${JSON.stringify({ mcpServers: servers }, null, 2)}\n`);
}

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [relative(stage, path)];
  });
}

function pngSize(path) {
  const bytes = readFileSync(path);
  if (bytes.toString("ascii", 1, 4) !== "PNG") return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

function https(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && value.length <= 1024;
  } catch {
    return false;
  }
}

function checkLimit(value, max, field) {
  if (typeof value !== "string" || !value.trim()) fail(`${field} is required.`);
  else if (value.length > max) fail(`${field} is ${value.length} characters; the limit is ${max}.`);
}

function checkIcon(path, field) {
  if (typeof path !== "string" || !path.startsWith("./")) return fail(`${field} must be a ./ path.`);
  const file = join(stage, path);
  if (!existsSync(file)) return fail(`${field} points to ${path}, which is not in the package.`);
  if (statSync(file).size > 5 * 1024 * 1024) fail(`${field} is over 5 MiB.`);
  const size = pngSize(file);
  if (!size) return fail(`${field} is not a PNG.`);
  if (size.width !== size.height) fail(`${field} is ${size.width}x${size.height}; it must be square.`);
  if (size.width < 48 || size.width > 4096) fail(`${field} is ${size.width}px; it must be 48 to 4096.`);
}

function checkCases(review) {
  const cases = review?.test_cases;
  const positive = cases?.positive ?? [];
  const negative = cases?.negative ?? [];
  if (positive.length !== 5) fail(`review.test_cases.positive has ${positive.length} cases; initial review needs exactly 5.`);
  if (negative.length !== 3) fail(`review.test_cases.negative has ${negative.length} cases; initial review needs exactly 3.`);
  positive.forEach((one, i) => {
    for (const field of ["description", "prompt", "tools_triggered", "expected_behavior"]) if (!one[field]?.trim()) fail(`positive case ${i + 1} has no ${field}.`);
  });
  negative.forEach((one, i) => {
    for (const field of ["description", "prompt"]) if (!one[field]?.trim()) fail(`negative case ${i + 1} has no ${field}.`);
  });
  if (!review?.demo_recording_url) warn("review.demo_recording_url is not set. The portal needs a video link before submission.");
}

function check(version) {
  const listed = files(stage);
  for (const banned of ["hooks/hooks.json", ".app.json", ".claude-plugin/marketplace.json", "CLAUDE.md", "settings.json"]) {
    if (listed.includes(banned)) fail(`${banned} cannot be in a submitted package.`);
  }
  if (listed.some((file) => file.startsWith("hooks/"))) fail("A hooks/ folder cannot be in a submitted package.");
  if (listed.some((file) => file.endsWith(".mcpb"))) fail(".mcpb files are not accepted.");

  const manifestText = readFileSync(join(stage, ".codex-plugin/plugin.json"), "utf8");
  const manifest = JSON.parse(manifestText);
  for (const word of ["test_credentials", "reviewer_instructions", "clientSecret", "userConfig", "user_config"]) {
    if (manifestText.includes(word)) fail(`The manifest mentions ${word}, which the package may not carry.`);
  }
  for (const field of ["apps", "hooks", "$schema"]) if (field in manifest) fail(`The Codex manifest may not have ${field}.`);
  if (!/^(?!.*(?:--|\.\.))[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(manifest.name ?? "") || manifest.name.length > 64) fail("name must be lowercase letters, numbers and single hyphens, at most 64 characters.");
  if (manifest.version !== version) fail(`The manifest says ${manifest.version}; VERSION says ${version}.`);
  checkLimit(manifest.description, 4000, "description");
  checkLimit(manifest.author?.name, 120, "author.name");
  if ((manifest.keywords ?? []).length > 25) fail("keywords has more than 25 entries.");
  if (manifest.mcpServers !== "./.mcp.json") fail('mcpServers must be "./.mcp.json".');

  const ui = manifest.interface ?? {};
  checkLimit(ui.displayName, 30, "interface.displayName");
  checkLimit(ui.shortDescription, 30, "interface.shortDescription");
  checkLimit(ui.longDescription, 4000, "interface.longDescription");
  checkLimit(ui.developerName, 80, "interface.developerName");
  checkLimit(ui.category, 80, "interface.category");
  if (!Array.isArray(ui.capabilities) || ui.capabilities.length > 20 || ui.capabilities.some((one) => one.length > 120)) fail("interface.capabilities must be a list of at most 20, each at most 120 characters.");
  for (const field of ["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"]) if (!https(ui[field])) fail(`interface.${field} must be an https URL.`);
  const prompts = [ui.defaultPrompt ?? []].flat();
  if (prompts.length > 3 || prompts.some((one) => one.length > 128 || one.includes("@")) || new Set(prompts).size !== prompts.length) fail("interface.defaultPrompt takes up to 3 different prompts, each at most 128 characters, with no @mentions.");
  checkIcon(ui.logo, "interface.logo");
  checkIcon(ui.composerIcon, "interface.composerIcon");

  const servers = Object.entries(JSON.parse(readFileSync(join(stage, ".mcp.json"), "utf8")).mcpServers ?? {});
  if (servers.length !== 1) fail(`.mcp.json has ${servers.length} servers; a plugin has exactly 1.`);
  for (const [name, server] of servers) {
    if (!https(server.url)) fail(`Server ${name} needs an https URL.`);
    if (server.headers && Object.keys(server.headers).length) fail(`Server ${name} has headers; submission rejects them.`);
    if ("command" in server) fail(`Server ${name} is local; this package is for the hosted server.`);
  }

  checkCases(manifest.extensions?.["com.openai"]?.review);
  return listed;
}

const version = sourceVersion();
build();
const listed = check(version);
for (const line of warnings) console.warn(`warning: ${line}`);
if (errors.length) {
  for (const line of errors) console.error(`error: ${line}`);
  process.exit(1);
}
const zip = join(dist, `station-${version}-openai.zip`);
rmSync(zip, { force: true });
execFileSync("zip", ["-X", "-q", "-r", zip, "."], { cwd: stage });
const zipped = execFileSync("unzip", ["-Z1", zip], { encoding: "utf8" }).trim().split("\n").filter((line) => !line.endsWith("/")).sort();
if (JSON.stringify(zipped) !== JSON.stringify([...listed].sort())) {
  console.error("error: the ZIP does not hold exactly the checked files.");
  process.exit(1);
}
console.log(`Built ${relative(root, zip)} with ${zipped.length} files:`);
for (const file of zipped) console.log(`  ${file}`);
