import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LevelChip } from "./rewards/LevelChip";
import { NavLink } from "./NavLink";

// The bar at the top of every page: the brand's dark "Ink" band (brand kit
// sections 6.1 and 7.3) with the logo and site name on the "start" side and
// the menu and language switch on the "end" side. In Arabic, start and end
// swap automatically because the page is right-to-left. The logo itself is
// never mirrored.
export async function SiteHeader() {
  const t = await getTranslations("SiteHeader");

  return (
    <header className="brand-band">
      {/* Fixed height (h-16 = 64 px): the lesson workspace relies on it (--header-height). */}
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 rounded-full">
          {/* The logo file is used exactly as it is (never recoloured or
              cropped). alt="" because the site name next to it already tells
              screen readers where the link goes. */}
          <Image
            src="/brand/mss-logo-150.png"
            alt=""
            width={40}
            height={40}
            loading="eager"
            className="size-9 shrink-0 sm:size-10"
          />
          {/* On phones the brand kit shows only the logo, so the name is
              hidden there but still read out by screen readers (sr-only). */}
          <span className="sr-only font-display text-xl font-bold sm:not-sr-only">
            {t("brand")}
          </span>
        </Link>
        <nav className="flex shrink-0 items-center gap-1 sm:gap-2">
          <NavLink href="/learn" section="/learn">
            {t("learn")}
          </NavLink>
          {/* "My journal" is hidden on phones to keep the header on one
              line; there, the level chip (which also opens the journal) is
              the way in. */}
          <span className="hidden md:contents">
            <NavLink href="/journal" section="/journal">
              {t("journal")}
            </NavLink>
          </span>
          <LevelChip />
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
