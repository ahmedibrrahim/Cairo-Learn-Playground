"use client";

// This is a client component ("use client") because it needs to know the
// current page address in the browser, so switching language keeps the
// visitor on the same page.

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";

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
      // The "on dark" button style for the Ink header band. The white focus
      // ring comes from the band itself (brand-band in globals.css).
      className={buttonClasses({ variant: "onDark" })}
    >
      {/* The language name is written in its own language. */}
      <span lang={otherLocale}>{t("switchTo")}</span>
    </Link>
  );
}
