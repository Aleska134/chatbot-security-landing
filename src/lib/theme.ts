// Tema día/noche. Vive solo en el navegador del visitante (localStorage).

export type Theme = "day" | "night";

export const THEME_STORAGE_KEY = "theme";

export function isTheme(value: unknown): value is Theme {
  return value === "day" || value === "night";
}

/** Decide el tema: primero lo guardado, si no, la preferencia del sistema. */
export function resolveTheme(saved: unknown, systemPrefersDark: boolean): Theme {
  if (isTheme(saved)) return saved;
  return systemPrefersDark ? "night" : "day";
}

/**
 * Script que se ejecuta antes de pintar la página para que no haya un
 * parpadeo del tema equivocado. Repite la lógica de resolveTheme en JS plano
 * porque corre antes de que cargue React.
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var t=(s==="day"||s==="night")?s:(matchMedia("(prefers-color-scheme: dark)").matches?"night":"day");document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
