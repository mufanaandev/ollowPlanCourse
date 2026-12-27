"use client";

import { useOs } from "./useOs";

/** A keyboard shortcut in running text: Ctrl on Windows, Command on a Mac. */
export function Key({ letter }: { letter: string }) {
  return `${useOs() === "mac" ? "Command" : "Ctrl"}+${letter}`;
}
