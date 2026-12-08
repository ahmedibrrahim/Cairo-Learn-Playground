import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { SiteHeader } from "@/components/SiteHeader";
import { LevelUpCelebration } from "@/components/rewards/LevelUpCelebration";
import { getDirection, routing } from "@/i18n/routing";
import "../globals.css";

// The four brand fonts (branding/BRAND-KIT.md, section 4). next/font downloads
// them when the site is built and serves them from our own site, so visitors
// make no request to Google. Each font gets a CSS variable (e.g. --font-inter);
// globals.css combines them into the Tailwind names font-sans (body text),
// font-display (headings) and font-mono (code).

// Inter: body text and buttons.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Space Grotesk: headings and big numbers.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

// JetBrains Mono: code and block names. preload: false because only small
// bits of a page use it, so the browser fetches it only when it's needed.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// IBM Plex Sans Arabic: all Arabic text. It isn't a "variable" font, so we
// list each weight we use (regular, medium, semibold, bold). preload: false so
// English pages don't download all four; the browser fetches a weight as soon
// as Arabic letters in that weight appear.
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${plexArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* Makes the interface text available to client components too. */}
        <NextIntlClientProvider>
          <SiteHeader />
          {children}
          <LevelUpCelebration />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
