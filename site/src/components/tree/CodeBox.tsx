"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import type { SourceFile } from "./buildTree";
import { highlight } from "./highlight";

type State = { status: "loading" } | { status: "failed" } | { status: "ready"; code: string };

type Props = {
  file: SourceFile & { name: string };
  locked: boolean;
  onCopied: () => void;
};

export function CodeBox({ file, locked, onCopied }: Props) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let current = true;
    fetch(file.url)
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.text();
      })
      .then((code) => current && setState({ status: "ready", code }))
      .catch(() => current && setState({ status: "failed" }));
    return () => {
      current = false;
    };
  }, [file.url]);

  const html = state.status === "ready" ? highlight(state.code, file.name) : null;

  return (
    <div className={locked ? "codeBox locked" : "codeBox"}>
      <div className="codeBar">
        <span>{file.path}</span>
        {state.status === "ready" && (
          <CopyButton
            text={state.code}
            label={locked ? "Copy is off: not in this step" : "Copy code"}
            disabled={locked}
            onCopied={onCopied}
          />
        )}
      </div>
      <pre tabIndex={0}>
        {state.status === "loading" && "Loading…"}
        {state.status === "failed" && "Could not load this file. Close it and open it again."}
        {state.status === "ready" &&
          (html === null ? (
            <code>{state.code}</code>
          ) : (
            <code dangerouslySetInnerHTML={{ __html: html }} />
          ))}
      </pre>
    </div>
  );
}
