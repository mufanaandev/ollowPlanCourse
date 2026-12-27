"use client";

import { saveOs, useOs, type Os } from "./useOs";
import "./os.css";

const choices: { os: Os; label: string }[] = [
  { os: "windows", label: "Windows" },
  { os: "mac", label: "Mac" },
];

export function OsSwitch() {
  const current = useOs();
  return (
    <span className="osSwitch" role="group" aria-label="Your computer">
      {choices.map(({ os, label }) => (
        <button key={os} type="button" aria-pressed={current === os} onClick={() => saveOs(os)}>
          {label}
        </button>
      ))}
    </span>
  );
}
