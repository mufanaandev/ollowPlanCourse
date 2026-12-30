"use client";

import { Fragment } from "react";
import { CopyButton } from "@/components/CopyButton";
import { useOs } from "@/components/os/useOs";
import { saveList, useStoredList } from "@/components/tree/useStoredFlag";

// Where a student has the course after "Download ZIP" and unzipping in Documents.
const scripts = {
  windows: "$HOME\\Documents\\ollowPlanCourse-main\\site\\scripts\\fill.mjs",
  mac: "$HOME/Documents/ollowPlanCourse-main/site/scripts/fill.mjs",
};

type Props = {
  number: string;
  title: string;
  files: string[];
  fill?: string;
  video: number;
  videoFiles: string[];
};

/** The open step's files: how many are copied, and the one command that fills them all. */
export function StepCounter({ number, title, files, fill, video, videoFiles }: Props) {
  const done = useStoredList("done");
  const count = files.filter((path) => done.has(path)).length;
  const os = useOs();
  const command = fill && `node ${scripts[os]} ${fill}`;

  return (
    <div className="stepCounter">
      <div className="stepCounterPart" role="status">
        <p className="stepCounterStep">Step {number}</p>
        <p className="stepCounterTitle">{title}</p>
        <p className="stepCounterCount">
          <b>{count}</b> of {files.length} done
          <span>{count === files.length ? "All done" : `${files.length - count} left`}</span>
        </p>
        <div className="stepCounterLine">
          <span style={{ width: `${(count / files.length) * 100}%` }} />
        </div>
      </div>
      {command && (
        <div className="stepCounterPart stepCounterFill">
          <b>{files.length === 1 ? "Fill the file at once" : `Fill all ${files.length} files at once`}</b>
          <code>
            {/* A line breaks only after a folder, never inside its name. */}
            {command.split(/(?<=[\\/])/).map((piece) => (
              <Fragment key={piece}>
                <span>{piece}</span>
                <wbr />
              </Fragment>
            ))}
          </code>
          {/* Copying is what counts the files, as it is for one file. */}
          <CopyButton
            text={command}
            label="Copy the command"
            onCopied={() => saveList("done", [...done, ...files])}
          />
          <p>Paste it in the terminal and press Enter</p>
        </div>
      )}
      <p className="stepCounterPart stepCounterVideo">
        Video {video}: {videoFiles.filter((path) => done.has(path)).length} of {videoFiles.length} done
      </p>
    </div>
  );
}
