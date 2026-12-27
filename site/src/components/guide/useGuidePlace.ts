"use client";

import { useSyncExternalStore } from "react";

/** Where the student is (kept in the browser) and whether the panel is open. */
export type Place = { at: number; open: boolean };

const key = "ollow-course:guide";
const start: Place = { at: 0, open: false };
const listeners = new Set<() => void>();
let cached: Place | null = null;

function read(): Place {
  if (!cached) {
    try {
      // The page always opens with the panel folded; only the step is brought back.
      cached = { ...start, ...JSON.parse(localStorage.getItem(key) ?? "{}"), open: false };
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
