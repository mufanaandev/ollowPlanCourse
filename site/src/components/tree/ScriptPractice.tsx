"use client";

import { useRef, useState } from "react";
import { useOs } from "@/components/os/useOs";
import "../steps/practice.css";
import "./script-practice.css";

type Target = "newFile" | "name" | "code" | "save" | "newTerminal" | "command";

type Screen = { hint: string; target?: Target };

// What the student does in VS Code, one screen for each action.
const screens: Screen[] = [
  { hint: "First press Copy the script on this page. In VS Code, press New File.", target: "newFile" },
  { hint: "Type the name make-files.mjs and press Enter.", target: "name" },
  { hint: "Click in the empty file and paste with Ctrl+V.", target: "code" },
  { hint: "Save with Ctrl+S. The dot beside the name goes away.", target: "save" },
  { hint: "Choose Terminal, then New Terminal. PowerShell opens.", target: "newTerminal" },
  { hint: "Type node make-files.mjs and press Enter.", target: "command" },
  { hint: "Done. The folders and empty files are there. Now fill them from the list below." },
];

/** A drawn VS Code that the student presses through; nothing is made on the computer. */
export function ScriptPractice({ preview, fileCount }: { preview: string; fileCount: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const mac = useOs() === "mac";

  const { target } = screens[index];
  const hint = mac
    ? screens[index].hint.replace("Ctrl+", "Command+").replace("PowerShell", "Terminal")
    : screens[index].hint;
  const isLast = index === screens.length - 1;
  const mark = (name: Target) => (target === name ? " marked" : "");
  const close = () => dialog.current?.close();

  const hasFile = index >= 2;
  const hasCode = index >= 3;
  const hasTerminal = index >= 5;

  return (
    <>
      <button
        type="button"
        className="button outline seeScriptSteps"
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
        }}
      >
        See the steps
      </button>
      <dialog ref={dialog} className="practice scriptPractice" aria-label="Script steps">
        <div className="practiceTop">
          <b>Script steps</b>
          <span>Practice: nothing is made</span>
          <button type="button" onClick={close}>
            Close
          </button>
        </div>
        <div className="editor">
          <div className="editorMenu">
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span className={mark("newTerminal")}>Terminal</span>
          </div>
          <div className="editorMain">
            <div className="explorer">
              <div className="explorerHead">
                <b>OLLOW-PLAN</b>
                <span className={mark("newFile")}>New File</span>
              </div>
              {isLast && (
                <>
                  <div>▸ scripts</div>
                  <div>▾ src</div>
                  <div className="nested">▸ app</div>
                  <div className="nested">▸ core</div>
                  <div className="nested">▸ server</div>
                  <div className="nested">▸ web</div>
                </>
              )}
              {index === 1 && <div className={`nameInput${mark("name")}`}>make-files.mjs</div>}
              {hasFile && <div className="chosen">make-files.mjs</div>}
              {isLast && (
                <>
                  <div>package.json</div>
                  <div>tsconfig.json</div>
                </>
              )}
            </div>
            <div className="editorRight">
              <div className={`editorTab${mark("save")}`}>
                {hasFile ? `make-files.mjs${index === 3 ? " ●" : ""}` : " "}
              </div>
              <pre className={`editorCode${mark("code")}`}>{hasCode ? preview : ""}</pre>
              {hasTerminal && (
                <div className={`terminal${mark("command")}`}>
                  <b>TERMINAL · {mac ? "zsh" : "PowerShell"}</b>
                  <div>{mac ? "you@mac ollow-plan % " : "PS C:\\Users\\you\\Documents\\ollow-plan> "}node make-files.mjs</div>
                  {isLast && <div>Made {fileCount} empty files.</div>}
                </div>
              )}
            </div>
          </div>
        </div>
        <p className="practiceHint">{hint}</p>
        <div className="scriptFoot">
          <span className="practiceCount">
            Step {index + 1} of {screens.length}
          </span>
          <button
            type="button"
            className="button outline"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            Back
          </button>
          <button
            type="button"
            className="button"
            onClick={() => (isLast ? close() : setIndex(index + 1))}
          >
            {isLast ? "Finish" : "Next"}
          </button>
        </div>
      </dialog>
    </>
  );
}
