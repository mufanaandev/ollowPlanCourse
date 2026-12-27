"use client";

import { useState } from "react";
import { partOf } from "@/components/parts/parts";
import type { SourceFile } from "./buildTree";
import { CodeBox } from "./CodeBox";
import { useCopyLocked } from "./stepFiles";
import { useStoredFlag } from "./useStoredFlag";

export function FileCard({ file }: { file: SourceFile & { name: string } }) {
  const [open, setOpen] = useState(false);

  const [done, toggleDone] = useStoredFlag("done", file.path);
  const locked = useCopyLocked(file.path, done);

  // Copying or downloading a file is what counts it.
  const count = () => {
    if (!done) toggleDone();
  };

  return (
    <>
      <div
        className={["file", open && "open", done && "done"].filter(Boolean).join(" ")}
        data-part={partOf(file.path)}
      >
        {done ? (
          <span className="tick" role="img" aria-label="Done">
            ✓
          </span>
        ) : (
          <span className="fileIcon" aria-hidden />
        )}
        <span className="fileName">{file.name}</span>
        <button
          type="button"
          className={done ? "button outline undo" : "button outline"}
          onClick={toggleDone}
        >
          {done ? "Undo" : "Mark done"}
        </button>
        {file.download ? (
          locked ? (
            <button type="button" className="button outline" disabled>
              Download
            </button>
          ) : (
            <a className="button outline" href={file.url} download={file.name} onClick={count}>
              Download
            </a>
          )
        ) : (
          <button
            type="button"
            className={open ? "button" : "button outline"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Open"}
          </button>
        )}
      </div>
      {open && <CodeBox file={file} locked={locked} onCopied={count} />}
    </>
  );
}
