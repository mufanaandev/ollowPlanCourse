"use client";

import { partOf } from "@/components/parts/parts";
import type { Folder } from "./buildTree";
import { FileCard } from "./FileCard";
import { useStoredFlag } from "./useStoredFlag";

/** A folder name that minimizes and opens its content, and the content itself. */
export function FolderBranch({ folder, root = false }: { folder: Folder; root?: boolean }) {
  const [minimized, toggle] = useStoredFlag("minimized", folder.path);

  return (
    <>
      <button
        type="button"
        className={root ? "folder root" : "folder"}
        data-part={partOf(folder.path)}
        aria-expanded={!minimized}
        onClick={toggle}
      >
        <span className="arrow" aria-hidden>
          {minimized ? "▸" : "▾"}
        </span>
        <span className="folderIcon" aria-hidden />
        {folder.name}
      </button>
      {/* Hidden, not removed, so that an open file is still open afterwards. */}
      <ul hidden={minimized}>
        {folder.folders.map((child) => (
          <li key={child.path} data-path={child.path}>
            <FolderBranch folder={child} />
          </li>
        ))}
        {folder.files.map((file) => (
          <li key={file.path} data-path={file.path}>
            <FileCard file={file} />
          </li>
        ))}
      </ul>
    </>
  );
}
