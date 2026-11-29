import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Sends "/" and any address without a language to the English page.
export default createMiddleware(routing);

export const config = {
  // Everything except API routes, Next internals, files with an extension and
  // the generated icons (/icon has no extension).
  matcher: "/((?!api|_next|_vercel|icon$|apple-icon$|.*\\..*).*)",
};
