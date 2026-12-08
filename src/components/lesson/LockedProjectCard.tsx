import { Lock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";

// A card for a project that isn't written yet. It is not a link, so it has
// no hover effect. Locked things use the "locked" colour with a white lock
// icon (brand kit section 3.4), and never colour alone: the chip also says
// "Coming soon" in words.
export async function LockedProjectCard({ code }: { code: string }) {
  const t = await getTranslations("Pathway");

  return (
    <div className={cardClasses({ radius: "xl", className: "flex h-full flex-col overflow-hidden" })}>
      <div className="grid aspect-video place-items-center bg-mist">
        <span className="grid size-16 place-items-center rounded-full bg-locked">
          <Lock className="size-8 text-white" />
        </span>
      </div>
      {/* items-start keeps the chip as wide as its text. */}
      <div className="flex flex-1 flex-col items-start gap-3 p-5">
        <h3 className="text-xl font-semibold">{code}</h3>
        <Chip tone="locked">{t("comingSoon")}</Chip>
      </div>
    </div>
  );
}
