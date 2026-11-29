import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Sends "/" to /en or /es, following the visitor's browser language.
export default createMiddleware(routing);

export const config = {
  // Everything except API routes, Next internals, files with an extension and
  // the generated icons (/icon has no extension).
  matcher: "/((?!api|_next|_vercel|icon$|apple-icon$|.*\\..*).*)",
};
