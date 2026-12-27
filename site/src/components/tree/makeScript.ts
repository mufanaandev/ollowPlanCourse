import type { SourceFile } from "./buildTree";

export const scriptName = "make-files.mjs";

/** A Node.js script that makes every folder and empty file, so that no name is typed by hand. */
export function makeScript(files: SourceFile[]): string {
  // A download is left out: an empty file in its place would look like the real one.
  const paths = files.filter((file) => !file.download).map((file) => `  ${JSON.stringify(file.path)},`);
  return `// Makes the folders and empty files of Ollow Plan. A file that exists is left as it is.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const files = [
${paths.join("\n")}
];

let made = 0;
for (const file of files) {
  mkdirSync(dirname(file), { recursive: true });
  if (existsSync(file)) continue;
  writeFileSync(file, "");
  made += 1;
}
console.log("Made " + made + " empty files.");
`;
}
