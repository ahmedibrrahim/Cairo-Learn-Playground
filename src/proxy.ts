import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// The proxy runs before every page request. next-intl uses it to send
// visitors from "/" to "/en" or "/ar" (based on their browser language or
// their last choice), and to keep the language prefix in every URL.
export default createMiddleware(routing);

export const config = {
  // Run on every path except Next.js internals, API routes and files with an
  // extension (images, favicon.ico, ...).
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
