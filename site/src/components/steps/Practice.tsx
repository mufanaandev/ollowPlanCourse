"use client";

import { useRef, useState } from "react";
import type { Installer, Screen } from "./installers";
import { SiteShot, type Site } from "./SiteShot";
import "./practice.css";

/** The button of a step and the popup where the student presses through the installer. */
export function Practice({ installer, site }: { installer: Installer; site?: Site }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  // Ticks the student changed, by screen and row.
  const [ticks, setTicks] = useState<Record<string, boolean>>({});

  // With a download page, the walkthrough begins there.
  const screens: Screen[] = site
    ? [{ head: "The download page", rows: [], hint: "Do 1, 2, 3 as marked." }, ...installer.screens]
    : installer.screens;
  const screen = screens[index];
  const onSite = Boolean(site) && index === 0;
  const isLast = index === screens.length - 1;
  const ticked = (row: number, on = false) => ticks[`${index}:${row}`] ?? on;
  const waiting = screen.rows.some(
    (row, at) => "check" in row && row.mustTick && !ticked(at, row.on),
  );
  const picks = screen.rows.some((row) => "pick" in row);

  const open = () => {
    setIndex(0);
    setTicks({});
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="button outline seeSteps" onClick={open}>
        See the steps
      </button>
      <dialog ref={dialog} className={`practice${onSite ? " onSite" : ""}`} aria-label={`${installer.name}: steps`}>
        <div className="practiceTop">
          <b>{installer.name}: steps</b>
          <span>{installer.note ?? "Practice: nothing is installed"}</span>
          <button type="button" onClick={close}>
            Close
          </button>
        </div>
        {onSite && site && <SiteShot site={site} />}
        <div className="setupWindow">
          <div className="setupBar">{installer.window}</div>
          <div className="setupHead">{screen.head}</div>
          <div className="setupBody">
            {screen.rows.map((row, at) => {
              const marked = "mark" in row && row.mark ? " marked" : "";
              if ("check" in row) {
                return (
                  <label key={`${index}:${at}`} className={`setupCheck${marked}`}>
                    <input
                      type="checkbox"
                      checked={ticked(at, row.on)}
                      onChange={(event) =>
                        setTicks({ ...ticks, [`${index}:${at}`]: event.target.checked })
                      }
                    />
                    {row.check}
                  </label>
                );
              }
              if ("pick" in row) {
                return (
                  <div key={`${index}:${at}`} className="setupPick">
                    <button
                      type="button"
                      className={`setupButton${marked}`}
                      onClick={() => setIndex(index + 1)}
                    >
                      {row.pick}
                    </button>
                    <span>{row.about}</span>
                  </div>
                );
              }
              if ("terminal" in row) {
                return (
                  <pre key={`${index}:${at}`} className="setupTerminal">
                    {row.terminal.join("\n")}
                  </pre>
                );
              }
              return <p key={`${index}:${at}`}>{row.text}</p>;
            })}
          </div>
          <div className="setupFoot">
            <button
              type="button"
              className="setupButton"
              disabled={index === 0}
              onClick={() => setIndex(index - 1)}
            >
              Back
            </button>
            <button
              type="button"
              className={`setupButton${picks ? "" : " marked"}`}
              disabled={picks || waiting}
              onClick={() => (isLast ? close() : setIndex(index + 1))}
            >
              {screen.next ?? "Next"}
            </button>
            <button type="button" className="setupButton" onClick={close}>
              Cancel
            </button>
          </div>
        </div>
        {!onSite && <p className="practiceHint">{screen.hint}</p>}
        <p className="practiceCount">
          Step {index + 1} of {screens.length}
        </p>
      </dialog>
    </>
  );
}
