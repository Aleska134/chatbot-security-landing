import { defineRouting } from "next-intl/routing";

// English first: "/" always opens the English page, whatever the browser
// language; Spanish is one click away. Every page carries /en or /es. No
// locale cookie: the language lives in the address, so the site sets no
// cookies at all.
export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: false,
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
