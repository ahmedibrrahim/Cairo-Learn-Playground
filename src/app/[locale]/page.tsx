import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

// The home page. It is a server component: it runs on the server and sends
// plain HTML to the browser, so it loads fast.
export default async function HomePage() {
  const t = await getTranslations("Home");

  return (
    <main className="flex flex-1 flex-col">
      {/* A light tint of the brand colour behind dark text keeps the text easy
          to read (white text on #00A99D does not have enough contrast). */}
      <section className="bg-brand/10 px-6 py-20 text-center sm:py-28">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-4xl font-extrabold leading-tight text-brand-dark sm:text-5xl">
            {t("title")}
          </h1>
          <div className="mx-auto mt-6 h-1.5 w-24 rounded-full bg-brand" />
          <p className="mt-6 text-lg font-medium text-neutral-800 sm:text-xl">
            {t("subtitle")}
          </p>
          <Link
            href="/learn/intro"
            className="mt-10 inline-flex min-h-12 items-center rounded-full bg-brand-dark px-8 text-lg font-bold text-white hover:bg-brand-dark/90"
          >
            {t("cta")}
          </Link>
        </div>
      </section>
    </main>
  );
}
