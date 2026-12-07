import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

// The bar at the top of every page: the site name on the "start" side and the
// language switch on the "end" side. In Arabic, start/end swap automatically
// because the page is right-to-left.
export async function SiteHeader() {
  const t = await getTranslations("SiteHeader");

  return (
    <header className="border-t-8 border-b border-t-brand border-b-brand/20 bg-white">
      {/* Fixed height (h-16): the lesson workspace relies on it (--header-height). */}
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="truncate text-lg font-extrabold text-brand-dark hover:text-brand sm:text-xl"
        >
          {t("brand")}
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/learn/intro"
            className="inline-flex min-h-11 items-center rounded-full px-4 font-bold text-neutral-800 hover:bg-brand/10 hover:text-brand-dark"
          >
            {t("learn")}
          </Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
