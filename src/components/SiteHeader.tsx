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
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <Link
          href="/"
          className="text-xl font-extrabold text-brand-dark hover:text-brand"
        >
          {t("brand")}
        </Link>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
