"use client";

// This is a client component ("use client") because it needs to know the
// current page address in the browser, so switching language keeps the
// visitor on the same page.

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const t = useTranslations("LanguageSwitcher");
  const locale = useLocale();
  const pathname = usePathname(); // the current path without /en or /ar

  // With two languages, the switch always points to the other one.
  const otherLocale = locale === "ar" ? "en" : "ar";

  return (
    <Link
      href={pathname}
      locale={otherLocale}
      hrefLang={otherLocale}
      aria-label={t("label")}
      className="inline-flex min-h-11 items-center rounded-full border-2 border-brand-dark px-5 font-bold text-brand-dark hover:bg-brand-dark hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
    >
      {/* The language name is written in its own language. */}
      <span lang={otherLocale}>{t("switchTo")}</span>
    </Link>
  );
}
