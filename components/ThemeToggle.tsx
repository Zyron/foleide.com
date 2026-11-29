"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Scheme = "light" | "dark";

// Dark is the site default; a light choice is remembered in localStorage.
const DEFAULT_SCHEME: Scheme = "dark";

function getStoredScheme(): Scheme | null {
  try {
    const v = localStorage.getItem("color-scheme");
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

function applyMeta(value: Scheme | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = value ?? DEFAULT_SCHEME;
  }
}

export function ThemeToggle() {
  const [rendered, setRendered] = useState<Scheme>(DEFAULT_SCHEME);

  useEffect(() => {
    const sync = () => {
      const stored = getStoredScheme();
      applyMeta(stored);
      setRendered(stored ?? DEFAULT_SCHEME);
    };
    sync();

    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") sync();
    };

    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggle = () => {
    const target: Scheme = rendered === "dark" ? "light" : "dark";
    try {
      if (target === DEFAULT_SCHEME) {
        localStorage.removeItem("color-scheme");
        applyMeta(null);
      } else {
        localStorage.setItem("color-scheme", target);
        applyMeta(target);
      }
    } catch {
      applyMeta(target === DEFAULT_SCHEME ? null : target);
    }
    setRendered(target);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={rendered === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={rendered === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
        color: "var(--text)",
      }}
    >
      {rendered === "dark" ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
