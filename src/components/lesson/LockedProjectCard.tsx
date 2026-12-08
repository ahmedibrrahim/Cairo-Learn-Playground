import { Lock } from "lucide-react";
import { getTranslations } from "next-intl/server";

// A card for a project that isn't written yet. It is not a link.
export async function LockedProjectCard({ code }: { code: string }) {
  const t = await getTranslations("Pathway");

  return (
    <div
      aria-label={t("lockedLabel", { code })}
      className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-5 text-center text-neutral-600"
    >
      <Lock className="size-8 text-muted" />
      <span className="font-display text-xl font-bold text-neutral-700">{code}</span>
      <span className="font-bold">{t("comingSoon")}</span>
    </div>
  );
}
