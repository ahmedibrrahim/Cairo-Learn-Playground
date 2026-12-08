import { Lock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";

// A grey "New robot · Coming soon" card on the "Choose your robot" screen.
// It shows learners that more robots are on the way. It is not a link, so
// it has no hover effect and can't be reached with the Tab key. Locked
// things use the "locked" colour with a white lock icon (brand kit section
// 3.4), and never colour alone: the chip also says "Coming soon" in words.
export async function ComingSoonKitCard() {
  const t = await getTranslations("KitSelect");

  return (
    <div className={cardClasses({ radius: "xl", className: "flex h-full flex-col overflow-hidden" })}>
      <div className="grid aspect-video place-items-center bg-mist">
        <span className="grid size-24 place-items-center rounded-full bg-locked">
          <Lock className="size-12 text-white" />
        </span>
      </div>
      {/* items-start keeps the chip as wide as its text. */}
      <div className="flex flex-1 flex-col items-start gap-3 p-5">
        <h2 className="text-xl font-semibold tracking-normal">{t("newRobot")}</h2>
        <Chip tone="locked" icon={<Lock />}>
          {t("comingSoon")}
        </Chip>
      </div>
    </div>
  );
}
