"use client";

import { CommandBox } from "@/components/CommandBox";
import { useOs } from "@/components/os/useOs";
import { Practice } from "@/components/steps/Practice";
import { problemsFor } from "./problems";
import "./trouble.css";

export function Troubleshooting() {
  const problems = problemsFor(useOs() === "mac");

  return (
    <section className="section" id="trouble">
      <h2>4. Troubleshooting</h2>
      <p>Find the message you see and click it.</p>
      <div className="problems">
        {problems.map((problem) => (
          <details key={problem.title}>
            <summary>{problem.title}</summary>
            <div className="problemBody">
              <p>{problem.text}</p>
              {problem.commands?.map((item) => (
                <CommandBox key={item.command} {...item} />
              ))}
              {problem.walkthrough && <Practice installer={problem.walkthrough} />}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
