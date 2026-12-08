import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";

// The home page. It is a server component: it runs on the server and sends
// plain HTML to the browser, so it loads fast.
export default async function HomePage() {
  const t = await getTranslations("Home");

  return (
    <main className="flex flex-1 flex-col">
      {/* The hero sits on the Ink brand band and carries on the header's band
          (brand kit section 6.1). Text on the band is white: the title fully,
          the subtitle at 80%. The content lines up with the logo above it. */}
      <section className="brand-band brand-band-under-header">
        <div className="mx-auto max-w-page px-4 pb-14 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
          {/* Display size: 40 px, or 32 px on phones (brand kit section 4.2). */}
          <h1 className="max-w-3xl text-h1 font-bold text-white sm:text-display">{t("title")}</h1>
          <p className="mt-3 max-w-[60ch] text-lg text-white/80">{t("subtitle")}</p>
          <Link href="/learn/intro" className={buttonClasses({ size: "lg", className: "mt-8" })}>
            {t("cta")}
          </Link>
        </div>
      </section>
    </main>
  );
}
