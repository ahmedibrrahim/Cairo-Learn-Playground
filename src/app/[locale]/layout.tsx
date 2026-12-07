import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { SiteHeader } from "@/components/SiteHeader";
import { getDirection, routing } from "@/i18n/routing";
import "../globals.css";

// "Cairo" is a Google font with both Latin and Arabic letters, so English and
// Arabic pages look consistent. next/font downloads it at build time and serves
// it from our own site (no extra request to Google from the visitor).
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
});

// Build both language versions ahead of time (/en and /ar).
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// The browser tab title and search-engine description, in the page's language.
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return {
    // Pages set their own title; it is shown as "Page title · Cairo Learn Playground".
    title: { default: t("title"), template: `%s · ${t("title")}` },
    description: t("description"),
  };
}

// The root layout wraps every page. It sets the language and text direction
// on <html>, which is what makes Arabic pages right-to-left.
export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={`${cairo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* Makes the interface text available to client components too. */}
        <NextIntlClientProvider>
          <SiteHeader />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
