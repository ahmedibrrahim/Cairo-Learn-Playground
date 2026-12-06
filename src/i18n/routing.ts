import { defineRouting } from "next-intl/routing";

// The languages the site supports. Every page lives under one of these
// prefixes, for example /en/... or /ar/...
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
});

export type Locale = (typeof routing.locales)[number];

// Arabic is written right-to-left; every other language here is left-to-right.
export function getDirection(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
