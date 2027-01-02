"use client";

import { useSyncExternalStore } from "react";

/** Replaces a whole list and tells every component that reads it. */
export function saveList(list: List, paths: Iterable<string>) {
  const next = new Set(paths);
  cache.set(list, next);
  try {
    localStorage.setItem(`ollow-course:${list}`, JSON.stringify([...next]));
  } catch {
    // Storage is blocked or full: the change still holds until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

/** A yes/no per path, kept in the browser so that a refresh does not lose the student's progress. */
type List = "done" | "minimized" | "steps";

// The steps behind a student who has the course open: ticked until they say otherwise.
const start: Partial<Record<List, string[]>> = { steps: ["how-open", "start-download", "start-node", "start-run"] };

const listeners = new Set<() => void>();
const cache = new Map<List, Set<string>>();

function read(list: List): Set<string> {
  let paths = cache.get(list);
  if (!paths) {
    try {
      const saved = localStorage.getItem(`ollow-course:${list}`);
      paths = new Set(saved ? JSON.parse(saved) : start[list]);
    } catch {
      paths = new Set();
    }
    cache.set(list, paths);
  }
  return paths;
}

function subscribe(listener: () => void) {
  // Another tab of the site changed the lists: read them again.
  const reload = () => {
    cache.clear();
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", reload);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", reload);
  };
}

const none: ReadonlySet<string> = new Set();

/** The whole list, for a component that reads many of its entries. */
export function useStoredList(list: List): ReadonlySet<string> {
  return useSyncExternalStore(
    subscribe,
    () => read(list),
    () => none,
  );
}

export function useStoredFlag(list: List, path: string): [boolean, () => void] {
  const on = useSyncExternalStore(
    subscribe,
    () => read(list).has(path),
    () => false,
  );

  function toggle() {
    const paths = new Set(read(list));
    if (!paths.delete(path)) paths.add(path);
    saveList(list, paths);
  }

  return [on, toggle];
}
