"use client";

import { useLayoutEffect } from "react";
import { useTranslations } from "next-intl";
import { THEME_STORAGE_KEY, resolveTheme, type Theme } from "@/lib/theme";
import { useTheme } from "@/lib/useTheme";

// The real theme is data-theme on <html>; this button only reads and sets it.
function applyTheme(theme: Theme, save: boolean) {
  document.documentElement.dataset.theme = theme;
  if (save) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // No storage (strict private mode): the choice lasts for this visit only.
    }
  }
}

export function ThemeToggle() {
  const t = useTranslations("nav");
  const theme = useTheme();

  // In development React remounts and drops the attribute set by the inline
  // script; put it back. In production this changes nothing.
  useLayoutEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {}
    applyTheme(resolveTheme(saved, matchMedia("(prefers-color-scheme: dark)").matches), false);
  }, []);

  const next: Theme = theme === "night" ? "day" : "night";
  return (
    <button
      type="button"
      onClick={() => applyTheme(next, true)}
      aria-label={`${t("theme")}: ${t(next)}`}
      title={t(next)}
      className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:text-ink"
    >
      {theme === "night" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  );
}
