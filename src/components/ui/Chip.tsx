import type { ReactNode } from "react";

// A small rounded label ("pill") for short facts and status, like "45 min"
// or "Finished". Brand kit section 7.4: 24 px tall, 12 px bold text, and a
// soft background with a matching text colour.
//
// Every tone below has at least 4.5:1 contrast between text and background,
// so the text is easy to read (brand kit section 9).

export type ChipTone = "info" | "success" | "warning" | "danger" | "xp" | "level" | "locked";

const TONES: Record<ChipTone, string> = {
  info: "bg-brand-50 text-brand-800",
  success: "bg-success-bg text-success",
  warning: "bg-warning-bg text-warning",
  danger: "bg-danger-bg text-danger",
  // XP (points) and levels (brand kit section 3.4): Ink on XP Gold is
  // 9.7:1, Level 700 on Level 100 is 6.5:1.
  xp: "bg-xp text-ink",
  level: "bg-level-100 text-level-700",
  // The kit's preview uses muted text here, but that is only 4.0:1 on this
  // background. Ink 3 is 7.2:1, so it passes the 4.5:1 rule.
  locked: "bg-line text-ink-3",
};

type Props = {
  tone?: ChipTone;
  /** An optional lucide icon shown before the text, e.g. <Clock />. */
  icon?: ReactNode;
  children: ReactNode;
};

export function Chip({ tone = "info", icon, children }: Props) {
  return (
    <span
      className={[
        "inline-flex min-h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold",
        // Size the icon (any <svg> placed directly inside) to match the text.
        "[&>svg]:size-3.5 [&>svg]:shrink-0",
        TONES[tone],
      ].join(" ")}
    >
      {icon}
      {children}
    </span>
  );
}
