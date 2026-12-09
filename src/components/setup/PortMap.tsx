import { Cpu } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { KitConfig } from "@/lib/content/types";

// Which module goes in which port, from kit.json: four rows with a big port
// number, then the parts that are already inside the robot. The numbers are
// in port order, like on the robot itself.
export async function PortMap({ kit, locale }: { kit: KitConfig; locale: Locale }) {
  const t = await getTranslations("Setup.ports");
  const modules = [...kit.modules].sort((a, b) => a.port - b.port);

  return (
    <>
      <ul className="my-4 grid gap-3 sm:grid-cols-2">
        {modules.map(({ id, port, name }) => (
          <li key={id} className="flex items-center gap-3 rounded-lg border border-line bg-mist p-3">
            <span
              aria-hidden="true"
              className="grid size-12 shrink-0 place-items-center rounded-md bg-brand-700 font-display text-2xl font-bold text-white"
            >
              {port}
            </span>
            <span>
              <span className="block text-sm font-semibold text-muted">{t("port", { port })}</span>
              <span className="block font-semibold">{name[locale]}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="my-4 flex items-start gap-3 rounded-md border border-brand-100 bg-brand-50 p-4">
        <Cpu aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-700" />
        {t("builtIn", { parts: kit.builtIn.map((part) => part.name[locale]).join(locale === "ar" ? "، " : ", ") })}
      </p>
    </>
  );
}
