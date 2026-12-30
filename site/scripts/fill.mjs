// Fills the files of one step at once, from the copy of the app that the course holds.
// Run it inside the ollow-plan folder: node <course>\site\scripts\fill.mjs boq core
//                                  or: node <course>\site\scripts\fill.mjs settings
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { partOf } from "../src/components/parts/parts.ts";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
const json = (path) => JSON.parse(readFileSync(join(site, path), "utf8"));

function stop(message) {
  console.error(message);
  process.exit(1);
}

if (basename(process.cwd()).toLowerCase() !== "ollow-plan") {
  stop("Run this inside your ollow-plan folder: the line in the terminal must end with ollow-plan>");
}

const { files } = json("src/data/files.json");
const groups = json("src/components/guide/fillGroups.json");
const milestones = json("src/data/milestones.json");
const [group, part] = process.argv.slice(2);

function wanted() {
  // The settings files lie directly in the project folder; the scripts beside them.
  if (group === "settings") {
    return files.filter((file) => !file.path.includes("/") || file.path.startsWith("scripts/"));
  }
  const paths = new Set((groups[group] ?? []).flatMap((screen) => milestones[screen]));
  return files.filter((file) => paths.has(file.path) && partOf(file.path) === part);
}

const chosen = wanted();
if (chosen.length === 0) stop("Nothing to fill. Copy the whole command from the course again.");

let filled = 0;
const kept = [];
for (const file of chosen) {
  const content = readFileSync(join(site, "public", file.url));
  if (existsSync(file.path) && statSync(file.path).size > 0) {
    // What the student already has is never overwritten.
    if (!readFileSync(file.path).equals(content)) kept.push(file.path);
    continue;
  }
  mkdirSync(dirname(file.path), { recursive: true });
  writeFileSync(file.path, content);
  filled += 1;
}

console.log(`Filled ${filled} ${filled === 1 ? "file" : "files"}. All files of this step: ${chosen.length}.`);
if (kept.length > 0) {
  console.log("These already had other text and were not changed:");
  for (const path of kept) console.log(`  ${path}`);
  console.log("To replace one, delete the file and run the command again.");
}
