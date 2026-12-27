"use client";

import { useSyncExternalStore } from "react";

// The files of the step that is open in the panel. While there are any, only they can be copied, so
// that a student cannot take the wrong file by mistake.

let files: ReadonlySet<string> | null = null;
const listeners = new Set<() => void>();

export function setStepFiles(paths: readonly string[] | null) {
  files = paths && new Set(paths);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** A finished file stays open to copying, so that a mistake in it can be put right. */
export function useCopyLocked(path: string, done: boolean): boolean {
  const outside = useSyncExternalStore(
    subscribe,
    () => files !== null && !files.has(path),
    () => false,
  );
  return outside && !done;
}
