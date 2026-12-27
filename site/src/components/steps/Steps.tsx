"use client";

import Image, { type StaticImageData } from "next/image";
import { Fragment } from "react";
import { CommandBox, type Command } from "@/components/CommandBox";
import { useOs } from "@/components/os/useOs";
import { Help, type HelpLink } from "@/components/trouble/Help";
import type { Installer } from "./installers";
import { Practice } from "./Practice";
import { SiteShot, type Site } from "./SiteShot";
import "./steps.css";

export type Step = {
  /** The step panel scrolls to this id. */
  id: string;
  title: string;
  /** One line, or one for each paragraph. */
  text: string | string[];
  download?: { label: string; href: string };
  /** The installer to press through in a popup. */
  installer?: Installer;
  /** What happens in the installer, one line for each screen. */
  process?: string[];
  /** A command may carry the fixes for the error it can give; they stand right under it. */
  commands?: (Command & { help?: HelpLink[] })[];
  picture?: { src: StaticImageData; alt: string };
  /** The download page; its address is that of the download button. */
  site?: Omit<Site, "href">;
  /**
   * What is different on a Mac; everything else is the same as above. `null` takes a thing
   * away: an `undefined` would be lost on the way from the server to the browser.
   */
  mac?: { [Key in keyof Omit<Step, "id" | "mac">]?: Step[Key] | null };
};

/** The step as one system sees it. */
function stepFor(step: Step, mac: boolean): Step {
  return mac ? ({ ...step, ...step.mac } as Step) : step;
}

/** The key that stops a program is named Control on a Mac. */
function keys(line: string, mac: boolean) {
  return mac ? line.replaceAll("Ctrl+C", "Control+C") : line;
}

/** A line with what to look for marked: `a name` in bold, ~what to delete~ in red. */
function marked(line: string) {
  return line.split(/(`[^`]+`|~[^~]+~)/).map((piece, index) => {
    if (!/^[`~]/.test(piece)) return piece;
    return (
      <code key={index} className={piece.startsWith("~") ? "mark remove" : "mark"}>
        {piece.slice(1, -1)}
      </code>
    );
  });
}

export function Steps({
  id,
  title,
  intro,
  macIntro,
  steps,
}: {
  id: string;
  title: string;
  intro?: string;
  macIntro?: string;
  steps: Step[];
}) {
  const mac = useOs() === "mac";

  return (
    <section className="section" id={id}>
      <h2>{title}</h2>
      {intro && <p>{mac ? (macIntro ?? intro) : intro}</p>}
      <ol className="steps">
        {steps.map((base, index) => {
          const step = stepFor(base, mac);
          const site = step.site && step.download && { ...step.site, href: step.download.href };
          return (
          <li key={step.title} id={step.id}>
            <span className="stepNumber" aria-hidden>
              {index + 1}
            </span>
            <div className="stepBody">
              <h3>{step.title}</h3>
              {[step.text].flat().map((line) => (
                <p key={line}>{marked(keys(line, mac))}</p>
              ))}
              {step.download && (
                <a
                  className="button outline"
                  href={step.download.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {step.download.label}
                </a>
              )}
              {step.process && (
                <ul className="process">
                  {step.process.map((line) => (
                    <li key={line}>{marked(line)}</li>
                  ))}
                </ul>
              )}
              {step.installer && (
                <div className="stepWalk">
                  <Practice installer={step.installer} site={site} />
                </div>
              )}
              {step.commands?.map(({ help, ...item }) => (
                <Fragment key={item.command}>
                  <CommandBox {...item} />
                  {help && (
                    <div className="helpRow">
                      {help.map((link) => (
                        <Help key={link.problem} {...link} />
                      ))}
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
            {step.picture && (
              <Image
                className="stepPicture"
                src={step.picture.src}
                alt={step.picture.alt}
                sizes="(min-width: 1300px) 600px, 45vw"
              />
            )}
            {site && <SiteShot site={site} className="stepSite" />}
          </li>
          );
        })}
      </ol>
    </section>
  );
}
