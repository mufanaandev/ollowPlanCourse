"use client";

import { useState } from "react";

export function CopyButton({
  text,
  label = "Copy",
  outline = false,
  onCopied,
  disabled = false,
}: {
  text: string;
  label?: string;
  outline?: boolean;
  onCopied?: () => void;
  disabled?: boolean;
}) {
  const [result, setResult] = useState<"Copied" | "Copy failed" | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setResult("Copied");
      onCopied?.();
    } catch {
      setResult("Copy failed");
    }
    setTimeout(() => setResult(null), 2000);
  }

  return (
    <button
      type="button"
      className={outline ? "button outline" : "button"}
      onClick={copy}
      disabled={disabled}
    >
      {result ?? label}
    </button>
  );
}
