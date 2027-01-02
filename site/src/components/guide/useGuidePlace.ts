"use client";

import { useSyncExternalStore } from "react";
import { videos } from "./videos";

/** Where the student is (kept in the browser) and whether the panel is open. */
export type Place = { at: number; open: boolean };

const key = "ollow-course:guide";
const start: Place = { at: 0, open: false };
// The very first visit opens the panel on what the students are going to build.
const firstVisit: Place = {
  at: videos.flatMap((video) => video.steps).findIndex((step) => step.id === "start-look"),
  open: true,
};
const listeners = new Set<() => void>();
let cached: Place | null = null;
let first = false;

/** True while this is the first time the student has the course open. */
export function isFirstVisit() {
  return first;
}

function read(): Place {
  if (!cached) {
    try {
      // Later visits open with the panel folded; only the step is brought back.
      const saved = localStorage.getItem(key);
      cached = saved ? { ...start, ...JSON.parse(saved), open: false } : firstVisit;
      // Kept at once, so that a refresh already counts as a later visit.
      first = !saved;
      if (first) localStorage.setItem(key, JSON.stringify(firstVisit));
    } catch {
      cached = start;
    }
  }
  return cached!;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function save(place: Place) {
  cached = place;
  try {
    localStorage.setItem(key, JSON.stringify(place));
  } catch {
    // Storage is blocked or full: the place still holds until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

/** `null` on the server, so that the panel does not jump from the start to the saved step. */
export function useGuidePlace(): [Place | null, (place: Place) => void] {
  return [useSyncExternalStore(subscribe, read, () => null), save];
}
