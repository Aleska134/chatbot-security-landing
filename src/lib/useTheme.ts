"use client";

import { useSyncExternalStore } from "react";
import type { Theme } from "./theme";

// The real theme is the data-theme attribute on <html>. This hook reads it and
// reports changes, for the theme button.

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "night" ? "night" : "day";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => "day" as Theme);
}

/** True if the visitor asked their system for reduced motion. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
