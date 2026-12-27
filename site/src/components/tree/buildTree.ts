export type SourceFile = { path: string; url: string; download: boolean };

export type Folder = {
  name: string;
  path: string;
  folders: Folder[];
  files: (SourceFile & { name: string })[];
};

/** The paths of all folders inside this one. */
export function folderPaths(folder: Folder): string[] {
  return folder.folders.flatMap((child) => [child.path, ...folderPaths(child)]);
}

export function buildTree(rootName: string, files: SourceFile[]): Folder {
  const root: Folder = { name: rootName, path: "", folders: [], files: [] };
  for (const file of files) {
    const parts = file.path.split("/");
    const name = parts.pop()!;
    let folder = root;
    for (const part of parts) {
      let next = folder.folders.find((child) => child.name === part);
      if (!next) {
        next = { name: part, path: `${folder.path}${part}/`, folders: [], files: [] };
        folder.folders.push(next);
      }
      folder = next;
    }
    folder.files.push({ ...file, name });
  }
  // src first, as the student works mostly there.
  root.folders.sort((a, b) => Number(b.name === "src") - Number(a.name === "src"));
  return root;
}
