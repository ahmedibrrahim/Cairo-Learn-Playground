import { hasLocale } from "next-intl";
import { locale as rootLocale } from "next/root-params";
import { type Locale, routing } from "./routing";

/** The language of the current page ("en" or "ar"), for server components. */
export async function currentLocale(): Promise<Locale> {
  const locale = await rootLocale();
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}
