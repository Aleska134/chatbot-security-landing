import { routing } from "@/i18n/routing";
import { SITE_URL } from "./site";

/** /en/privacy and /es/privacy point at each other so search engines don't treat them as copies. */
export function pageAlternates(locale: string, path: string) {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`]));
  return {
    canonical: languages[locale] ?? languages[routing.defaultLocale],
    languages: { ...languages, "x-default": languages[routing.defaultLocale] } as Record<string, string>,
  };
}
