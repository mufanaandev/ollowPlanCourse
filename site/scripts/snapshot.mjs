// Copies the files of the tagged app version into the site, byte for byte.
// Run: npm run snapshot (the app repository is only read).
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TAG = "v1.0.7";
const site = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = process.env.APP_REPO ?? path.join(site, "..", "..", "ollowPlan");
const codeDir = path.join(site, "public", "code");

// Students do not need these to run the app: tests and repository housekeeping.
const leftOut = [
  /\.test\.tsx?$/,
  /^vitest\.config\.ts$/,
  /^src\/server\/(test-setup|server-only-stub)\.ts$/,
  /^\.github\//,
  // putting the app on a server is not part of the course
  /^deploy\//,
  /^\.gitattributes$/,
  /^\.(gitignore|prettierignore|prettierrc\.json)$/,
  /^README\.md$/,
];
// Shown as a download: a picture cannot be copied as text.
const downloads = /\.(png|ico|webp|jpe?g)$/;

const git = (...args) => execFileSync("git", ["-C", app, ...args], { maxBuffer: 64 * 1024 * 1024 });

const paths = git("ls-tree", "-r", "-z", "--name-only", TAG)
  .toString("utf8")
  .split("\0")
  .filter((file) => file && !leftOut.some((pattern) => pattern.test(file)))
  .sort();

rmSync(codeDir, { recursive: true, force: true });
mkdirSync(codeDir, { recursive: true });

// Stored under a number, so that names like [id] or .env.example need no special handling.
const files = paths.map((file, index) => {
  const download = downloads.test(file);
  const stored = `${index}${download ? path.extname(file) : ".txt"}`;
  writeFileSync(path.join(codeDir, stored), git("cat-file", "blob", `${TAG}:${file}`));
  return { path: file, url: `/code/${stored}`, download };
});

writeFileSync(
  path.join(site, "src", "data", "files.json"),
  `${JSON.stringify({ tag: TAG, files }, null, 2)}\n`,
);
console.log(`${files.length} files from ${TAG}`);

// The order in which a student fills the files: screen by screen, so that the app can be run and
// looked at after each one. Worked out from the imports of the tagged files, never typed.
const source = new Map(files.map((file, index) => [file.path, { ...file, index }]));
const read = (file) => git("cat-file", "blob", `${TAG}:${file}`).toString("utf8");
const resolve = (from, spec) => {
  let base = null;
  if (spec.startsWith("@/")) base = `src/${spec.slice(2)}`;
  else if (spec.startsWith(".")) base = path.posix.join(path.posix.dirname(from), spec);
  if (!base) return null;
  const tries = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"].map((end) => base + end);
  return tries.find((file) => source.has(file)) ?? null;
};
const importPattern = /(?:^\s*(?:import|export)\s+(?:[^"';]*?from\s+)?|import\()\s*["']([^"']+)["']/gm;
const needed = (start) => {
  const seen = new Set();
  const visit = (file) => {
    if (!file || seen.has(file)) return;
    seen.add(file);
    if (!/\.(tsx?|mjs|css)$/.test(file)) return;
    for (const match of read(file).matchAll(importPattern)) visit(resolve(file, match[1]));
  };
  start.forEach(visit);
  return [...seen];
};

const page = (name) => `src/app/${name}`;
const routes = (...names) => names.map((name) => page(`api/${name}/route.ts`));
const milestones = {
  projects: [
    ...["layout.tsx", "page.tsx", "icon.svg", "favicon.ico", "apple-icon.png"].map(page),
    ...["error.tsx", "global-error.tsx", "not-found.tsx", "robots.ts"].map(page),
    "src/instrumentation-client.ts",
    // the lines behind every page: the global style sheet points at it, so no import names it
    page("network.svg"),
    "src/proxy.ts",
    "src/instrumentation.ts",
    ...routes("projects", "health"),
  ],
  boq: [page("projects/[id]/page.tsx"), ...routes("projects/[id]")],
  library: [
    ...["library", "productivity", "settings"].map((name) => page(`${name}/page.tsx`)),
    ...routes("library", "productivity/lines", "productivity/work-types"),
    ...routes("productivity/work-types/[id]", "settings/units", "settings/workers"),
    ...routes("settings/workers/[id]"),
  ],
  manDays: [page("projects/[id]/resources/page.tsx")],
  schedule: [page("projects/[id]/schedule/page.tsx")],
  money: ["manpower", "budget", "cashflow", "earned"].map((name) =>
    page(`projects/[id]/${name}/page.tsx`),
  ),
  reports: [page("projects/[id]/reports/page.tsx"), ...routes("projects/[id]/reports/[report]")],
  signIn: [
    ...["login", "two-factor"].map((name) => page(`${name}/page.tsx`)),
    // Pictures of the sign in screen: its style sheet points at them, so no import names them.
    ...["card-network.svg"].map(
      (name) => `src/web/screens/login/${name}`,
    ),
    ...routes("auth/login", "auth/logout", "auth/two-factor/start", "auth/two-factor/confirm"),
    ...routes("auth/two-factor/off", "account/password", "account/sessions", "account/sessions/[id]"),
  ],
};

// The settings files and the scripts are filled before the first screen.
const filled = new Set(paths.filter((file) => !file.startsWith("src/")));
const order = {};
for (const [name, start] of Object.entries(milestones)) {
  const unknown = start.filter((file) => !source.has(file));
  if (unknown.length) throw new Error(`Not in ${TAG}: ${unknown.join(", ")}`);
  order[name] = needed(start)
    .filter((file) => !filled.has(file))
    .sort();
  order[name].forEach((file) => filled.add(file));
}
const forgotten = paths.filter((file) => !filled.has(file));
if (forgotten.length) throw new Error(`In no milestone: ${forgotten.join(", ")}`);

writeFileSync(
  path.join(site, "src", "data", "milestones.json"),
  `${JSON.stringify(order, null, 2)}\n`,
);
