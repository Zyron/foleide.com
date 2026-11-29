"use client";

import { useState } from "react";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard unavailable: user can select the text manually */
        }
      }}
      className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border"
      style={{ borderColor: "var(--border)", color: "var(--text)" }}
      aria-live="polite"
    >
      {copied ? "Copied" : label}
    </button>
  );
}
