"use client";

import { Lightbulb } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { DisclosureCard } from "@/components/ui/DisclosureCard";

// The hints of a Design step (docs/LEARNING-DESIGN.md section 5.6), one at a
// time. At first there is one closed card: "Need a hint? (1 of 3)". Opening
// it shows only that hint, and the card for the next one appears below it.
// Hints already opened stay on the page, so the learner can compare them.
//
// Asking for help is part of building: hints never cost XP, and which ones
// were opened is not saved.
// The hints themselves are drawn on the server and passed in as `hints`.
export function HintCards({ hints }: { hints: ReactNode[] }) {
  const t = useTranslations("Lesson");
  const [openedCount, setOpenedCount] = useState(0);
  const total = hints.length;

  return (
    <div className="mt-8 space-y-3">
      {/* The opened hints, plus one closed card for the next hint. */}
      {hints.slice(0, openedCount + 1).map((hint, index) => (
        <DisclosureCard
          key={index}
          icon={Lightbulb}
          label={
            index < openedCount
              ? t("hintNumber", { number: index + 1, total })
              : t("needHint", { number: index + 1, total })
          }
          onOpen={() => setOpenedCount((count) => Math.max(count, index + 1))}
        >
          {hint}
        </DisclosureCard>
      ))}
    </div>
  );
}
