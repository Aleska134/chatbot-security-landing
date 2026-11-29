import { defineRouting } from "next-intl/routing";

// English by default; every page carries /en or /es. No locale cookie: the
// language lives in the address, so the site sets no cookies at all.
export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];
