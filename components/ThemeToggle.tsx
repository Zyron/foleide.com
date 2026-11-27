"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Scheme = "light" | "dark";

function getSystemScheme(): Scheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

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
    meta.content = value ?? "light dark";
  }
}

export function ThemeToggle() {
  const [rendered, setRendered] = useState<Scheme>("light");

  useEffect(() => {
    const sync = () => {
      const stored = getStoredScheme();
      applyMeta(stored);
      setRendered(stored ?? getSystemScheme());
    };
    sync();

    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") sync();
    };
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      // Never remove a stored override on system change — only update UI if following system
      const stored = getStoredScheme();
      if (!stored) setRendered(getSystemScheme());
    };

    window.addEventListener("storage", onStorage);
    mq.addEventListener("change", onSystemChange);
    return () => {
      window.removeEventListener("storage", onStorage);
      mq.removeEventListener("change", onSystemChange);
    };
  }, []);

  const toggle = () => {
    const system = getSystemScheme();
    const target: Scheme = rendered === "dark" ? "light" : "dark";
    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        applyMeta(null);
      } else {
        localStorage.setItem("color-scheme", target);
        applyMeta(target);
      }
    } catch {
      applyMeta(target === system ? null : target);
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
