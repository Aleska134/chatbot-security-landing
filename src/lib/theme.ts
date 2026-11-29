// Light/dark theme. Lives only in the visitor's browser (localStorage).

export type Theme = "day" | "night";

export const THEME_STORAGE_KEY = "theme";

export function isTheme(value: unknown): value is Theme {
  return value === "day" || value === "night";
}

/** The saved choice first, otherwise the system preference. */
export function resolveTheme(saved: unknown, systemPrefersDark: boolean): Theme {
  if (isTheme(saved)) return saved;
  return systemPrefersDark ? "night" : "day";
}

/**
 * Runs before the first paint so the wrong theme never flashes. It repeats
 * resolveTheme in plain JS because it runs before React loads.
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var t=(s==="day"||s==="night")?s:(matchMedia("(prefers-color-scheme: dark)").matches?"night":"day");document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
