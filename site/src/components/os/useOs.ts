"use client";

import { useSyncExternalStore } from "react";

/** The student's system; the page shows the commands and steps of this one only. */
export type Os = "windows" | "mac";

const KEY = "ollow-course:os";
const listeners = new Set<() => void>();
let chosen: Os | null = null;

function read(): Os {
  if (!chosen) {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      // Storage is blocked: the choice holds until the page is closed.
    }
    // Before the student chooses, the computer that opens the page decides.
    chosen = saved === "windows" || saved === "mac" ? saved : /Mac/.test(navigator.userAgent) ? "mac" : "windows";
  }
  return chosen;
}

export function saveOs(os: Os) {
  chosen = os;
  try {
    localStorage.setItem(KEY, os);
  } catch {
    // See above.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useOs(): Os {
  return useSyncExternalStore(subscribe, read, () => "windows");
}
