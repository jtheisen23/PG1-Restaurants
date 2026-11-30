"use client";

import { useCallback, useSyncExternalStore } from "react";

type Mode = "light" | "dark";

const EVENT = "pg1-theme-change";

/** Subscribes to both OS preference changes and our own toggle. */
function subscribe(onChange: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    mq.removeEventListener("change", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/** The <html data-theme> attribute is the source of truth; OS preference is the fallback. */
function getSnapshot(): Mode {
  const attr = document.documentElement.dataset.theme;
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getServerSnapshot(): Mode {
  return "light";
}

export function ThemeToggle() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback(() => {
    const next: Mode = getSnapshot() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("pg1-theme", next);
    } catch {
      /* private mode / blocked storage — the toggle still works for this visit */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex size-10 items-center justify-center rounded-full border transition-colors hover:opacity-70"
      style={{ borderColor: "var(--line)", color: "var(--fg)" }}
    >
      {/* Server renders the light icon; the client corrects it on hydration. */}
      <span aria-hidden="true" className="text-base leading-none" suppressHydrationWarning>
        {mode === "dark" ? "☀" : "☾"}
      </span>
    </button>
  );
}
