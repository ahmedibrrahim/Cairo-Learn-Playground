"use client";

import { useTranslations } from "next-intl";

type Props = {
  /** Connects the box to its <label htmlFor={id}>, which each page writes itself. */
  id: string;
  value: string;
  onChange: (value: string) => void;
  /** The longest line allowed: 80 in Explore and Design. */
  maxChars?: number;
};

// A box for one short line of text, with a friendly counter. Used by the
// Think cards and the reflection (docs/LEARNING-DESIGN.md section 3: tap
// first, short text only).
export function ShortTextField({ id, value, onChange, maxChars = 80 }: Props) {
  const t = useTranslations("ShortText");
  return (
    <>
      {/* maxLength stops typing at the limit, so there is never an error.
          dir="auto" lets the line follow the language the learner types in. */}
      <input
        id={id}
        type="text"
        dir="auto"
        value={value}
        maxLength={maxChars}
        onChange={(event) => onChange(event.target.value.slice(0, maxChars))}
        placeholder={t("typeHere")}
        aria-describedby={`${id}-count`}
        className="min-h-14 w-full rounded-lg border-2 border-line bg-surface px-4 text-lg text-ink placeholder:text-muted focus:border-brand-700"
      />
      {/* The counter is muted text, never red. */}
      <p id={`${id}-count`} className="mt-2 text-end text-sm text-muted">
        {t("charCount", { count: value.length, max: maxChars })}
      </p>
    </>
  );
}
