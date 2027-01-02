"use client";

import { CommandBox } from "@/components/CommandBox";
import { useOs } from "@/components/os/useOs";
import { Practice } from "@/components/steps/Practice";
import { problemsFor } from "./problems";
import "./trouble.css";

export type HelpLink = { label: string; problem: "code" | "node" | "mongo-stopped" | "mongo-missing" | "mac-tools" };

/** A small button in a step that shows one troubleshooting entry there. */
export function Help({ label, problem }: HelpLink) {
  const entry = problemsFor(useOs() === "mac").find((item) => item.id === problem);
  if (!entry) return null;
  return (
    <details className="guideHelp">
      <summary>{label}</summary>
      <p>{entry.text}</p>
      {entry.commands?.map((item) => (
        <CommandBox key={item.command} {...item} />
      ))}
      {entry.walkthrough && <Practice installer={entry.walkthrough} />}
    </details>
  );
}
