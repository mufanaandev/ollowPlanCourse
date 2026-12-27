/** The parts of the app. Each has one color, in the tree and in the Steps panel (parts.css). */
export const parts = [
  { id: "core", name: "Core", about: "the calculations" },
  { id: "server", name: "Server", about: "database and sign in" },
  { id: "web", name: "Web", about: "the screens" },
  { id: "app", name: "App", about: "the addresses" },
  { id: "setup", name: "Setup", about: "settings and scripts" },
] as const;

export type Part = (typeof parts)[number]["id"];

/** The part a file or folder of the project belongs to; the folders "src" and the root hold all of them. */
export function partOf(path: string): Part | undefined {
  if (path === "" || path === "src/") return undefined;
  const folder = /^src\/(core|server|web|app)\//.exec(path);
  if (folder) return folder[1] as Part;
  // The files directly in src belong to the server.
  return path.startsWith("src/") ? "server" : "setup";
}
