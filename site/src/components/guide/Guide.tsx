"use client";

import { useEffect, useRef, useState } from "react";
import { parts } from "@/components/parts/parts";
import { setStepFiles } from "@/components/tree/stepFiles";
import { saveList, useStoredList } from "@/components/tree/useStoredFlag";
import data from "@/data/files.json";
import { StatusLine } from "./StatusLine";
import { StepCounter } from "./StepCounter";
import { isFirstVisit, useGuidePlace } from "./useGuidePlace";
import { videos, type GuideStep } from "./videos";
import "./guide.css";

const steps = videos.flatMap((video, v) =>
  video.steps.map((step, s) => ({ ...step, video: v, number: `${v + 1}.${s + 1}` })),
);

function pathsOf(target: GuideStep["target"]): string[] {
  return target && "path" in target ? [target.path].flat() : [];
}

/** The files a target stands for: a folder stands for everything in it. */
function filesOf(target: GuideStep["target"]): string[] {
  const paths = pathsOf(target);
  return data.files
    .map((file) => file.path)
    .filter((file) => paths.some((path) => (path.endsWith("/") ? file.startsWith(path) : file === path)));
}

function findTargets(target: GuideStep["target"]): HTMLElement[] {
  if (!target) return [];
  if ("id" in target) return [document.getElementById(target.id)].filter((found) => !!found);
  return pathsOf(target)
    .map((path) => document.querySelector<HTMLElement>(`[data-path="${path}"]`))
    .filter((found) => !!found);
}

/** Brings what the step talks about to the middle; if it is too tall, its start below the legend. */
function showInMiddle(elements: HTMLElement[]) {
  if (elements.length === 0) return;
  const boxes = elements.map((element) => element.getBoundingClientRect());
  const top = Math.min(...boxes.map((box) => box.top));
  const height = Math.max(...boxes.map((box) => box.bottom)) - top;
  const covered = 240; // the header, the status line and the bar above the tree
  const space = window.innerHeight - height;
  window.scrollBy({ top: top - (space / 2 > covered ? space / 2 : covered), behavior: "smooth" });
}

/** The panel that leads the student through the page, step by step, in place of a video. */
export function Guide() {
  const [place, setPlace] = useGuidePlace();
  const done = useStoredList("steps");
  const minimizedFolders = useStoredList("minimized");
  // Counts the moves the student made, so that the page only scrolls when asked to.
  const [moves, setMoves] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const currentItem = useRef<HTMLDivElement>(null);
  // Undo all asks once more, so that one stray click does not lose the ticks.
  const [asking, setAsking] = useState(false);
  // The open video can be shut by pressing its title again; the student keeps their place.
  const [shut, setShut] = useState(false);

  const at = Math.min(place?.at ?? 0, steps.length - 1);
  const current = steps[at];
  const open = place?.open ?? false;
  // A video turns green when every one of its steps is ticked, the panel when all videos are.
  const complete = videos.map((video) => video.steps.every((step) => done.has(step.id)));
  const allDone = complete.every(Boolean);

  useEffect(() => {
    if (!open) return;
    const elements = findTargets(steps[at].target);
    elements.forEach((element) => element.classList.add("guided"));
    // A first visit also starts at what the open step talks about, not at the top.
    if (moves > 0 || isFirstVisit()) showInMiddle(elements);
    return () => elements.forEach((element) => element.classList.remove("guided"));
  }, [at, open, moves]);

  useEffect(() => {
    const files = open ? filesOf(steps[at].target) : [];
    setStepFiles(files.length > 0 ? files : null);
    return () => setStepFiles(null);
  }, [at, open]);

  // The wheel over the panel moves the panel only: at its top or end the page stays where it is.
  useEffect(() => {
    const box = panel.current;
    if (!box) return;
    const hold = (event: WheelEvent) => {
      // A popup opened from a step scrolls by itself; Ctrl and the wheel zoom the page.
      if (event.ctrlKey || event.deltaY === 0 || (event.target as Element).closest("dialog")) return;
      const atTop = box.scrollTop <= 0;
      const atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight - 1;
      if (event.deltaY < 0 ? atTop : atEnd) event.preventDefault();
    };
    box.addEventListener("wheel", hold, { passive: false });
    return () => box.removeEventListener("wheel", hold);
  }, [open]);

  // Keeps the open step visible inside the panel without moving the page.
  useEffect(() => {
    const box = panel.current;
    const item = currentItem.current;
    if (!box || !item) return;
    const below = item.offsetTop + item.offsetHeight - box.clientHeight;
    if (box.scrollTop < below) box.scrollTop = Math.min(below, item.offsetTop);
    if (box.scrollTop > item.offsetTop) box.scrollTop = item.offsetTop;
  }, [at, open, shut]);

  const openFolders = (step: GuideStep) => {
    const paths = pathsOf(step.target);
    if (paths.length === 0) return;
    saveList(
      "minimized",
      [...minimizedFolders].filter(
        (folder) => folder !== "" && !paths.some((path) => path.startsWith(folder)),
      ),
    );
  };

  const go = (index: number) => {
    openFolders(steps[index]);
    setShut(false);
    setPlace({ at: index, open: true });
    setMoves(moves + 1);
  };

  // Video 1 is the pop up itself, so its circle opens it; every other circle opens its steps.
  const pick = (video: number) => {
    go(steps.findIndex((step) => step.video === video));
    if (video === 0) document.getElementById("how-it-works")?.click();
  };
  const line = (
    <StatusLine titles={videos.map((video) => video.title)} current={current.video} onPick={pick} />
  );

  // The panel waits until the browser has said where the student was; the line is there from the start.
  if (!place) return line;

  if (!open) {
    return (
      <>
        {line}
        <nav className={allDone ? "guideRail allDone" : "guideRail"} aria-label="Steps">
          <button type="button" className="railOpen" onClick={() => go(at)}>
            Steps
          </button>
          {videos.map((video, v) => {
            const active = v === current.video;
            return (
              <button
                key={video.title}
                type="button"
                className={["railItem", active && "active", complete[v] && "finished"]
                  .filter(Boolean)
                  .join(" ")}
                data-part={active ? (current.part ?? video.part) : video.part}
                title={video.title}
                aria-label={`${v + 1}. ${video.title}${complete[v] ? ", done" : ""}`}
                aria-current={active ? "step" : undefined}
                // The current video keeps its step; another one starts at its first step.
                onClick={() => go(active ? at : steps.findIndex((step) => step.video === v))}
              >
                {active && !complete[v] ? current.number : v + 1}
              </button>
            );
          })}
        </nav>
      </>
    );
  }

  const toggleDone = () => {
    const next = new Set(done);
    if (!next.delete(current.id)) next.add(current.id);
    saveList("steps", next);
  };

  const files = filesOf(current.target);

  return (
    <>
      {line}
      {files.length > 0 && (
        <StepCounter
          number={current.number}
          title={current.title}
          files={files}
          fill={current.fill}
          video={current.video + 1}
          videoFiles={[
            ...new Set(videos[current.video].steps.flatMap((step) => filesOf(step.target))),
          ]}
        />
      )}
      <aside className="guide" ref={panel} aria-label="Steps">
        <div className="guideHead">
          <b>Steps</b>
          <span className="guideHeadButtons">
            <button
              type="button"
              disabled={done.size === 0}
              onClick={() => {
                if (asking) saveList("steps", []);
                setAsking(!asking);
              }}
              onBlur={() => setAsking(false)}
            >
              {asking ? "Press again to undo" : "Undo all"}
            </button>
            <button type="button" onClick={() => setPlace({ at, open: false })}>
              Minimize
            </button>
          </span>
        </div>
        <p className={allDone ? "guideCount allDone" : "guideCount"}>
          {allDone ? `✓ All ${steps.length} steps done` : `${at + 1} of ${steps.length}`}
        </p>
        <div className={allDone ? "guideLine allDone" : "guideLine"}>
          <span style={{ width: `${allDone ? 100 : ((at + 1) / steps.length) * 100}%` }} />
        </div>
        {videos.map((video, v) => {
          const finished = video.steps.filter((step) => done.has(step.id)).length;
          const active = v === current.video;
          const first = steps.findIndex((step) => step.video === v);
          return (
            <div
              key={video.title}
              className={["guideRow", active && !shut && "open", complete[v] && "finished"]
                .filter(Boolean)
                .join(" ")}
              data-part={video.part}
            >
              <button
                type="button"
                className={active ? "guideVideo active" : "guideVideo"}
                aria-expanded={active && !shut}
                onClick={() => (active ? setShut(!shut) : go(first))}
              >
                <span className="guideNumber">{v + 1}</span>
                {video.title}
                <span className="guideSide">
                  {(active || finished > 0) && (
                    <span className="guideDoneCount">
                      {/* The open video counts where the student is, the others what is ticked. */}
                      {complete[v]
                        ? "✓ Done"
                        : `${active ? at - first + 1 : finished} of ${video.steps.length}`}
                    </span>
                  )}
                  <span className="guidePart">{parts.find((part) => part.id === video.part)?.name}</span>
                </span>
              </button>
              {active && !shut && (
                <ul className="guideSteps">
                  {video.steps.map((step, s) => {
                    const index = first + s;
                    const isCurrent = index === at;
                    return (
                      <li key={step.id} data-part={step.part}>
                        <div ref={isCurrent ? currentItem : undefined}>
                          <button
                            type="button"
                            className={isCurrent ? "guideStep current" : "guideStep"}
                            aria-current={isCurrent ? "step" : undefined}
                            onClick={() => go(index)}
                          >
                            <span className="guideNumber">{steps[index].number}</span>
                            {step.title}
                            {done.has(step.id) && (
                              <span className="guideTick" role="img" aria-label="Done">
                                ✓
                              </span>
                            )}
                          </button>
                          {isCurrent && (
                            <div className="guideDetail">
                              <div className="guideButtons">
                                <button
                                  type="button"
                                  className="button outline"
                                  disabled={at === 0}
                                  onClick={() => go(at - 1)}
                                >
                                  Back
                                </button>
                                <button type="button" className="button outline" onClick={toggleDone}>
                                  {done.has(step.id) ? "Undo" : "Done"}
                                </button>
                                <button
                                  type="button"
                                  className="button guideNext"
                                  disabled={at === steps.length - 1}
                                  onClick={() => go(at + 1)}
                                >
                                  Next
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </aside>
    </>
  );
}
