import { Lock, type LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  /** The circle's colour when earned, e.g. "bg-brand-700". */
  color: string;
  earned: boolean;
};

// A badge, drawn like the logo: a solid circle with a white line icon
// (brand kit section 3.4). A badge not earned yet is the Locked grey circle
// with a white lock instead, so the difference never depends on colour alone.
// It is a picture only (aria-hidden): the badge's name and "earned / not
// yet" are written next to it.
export function BadgeCircle({ icon: Icon, color, earned }: Props) {
  return (
    <span
      aria-hidden="true"
      className={[
        "grid size-16 shrink-0 place-items-center rounded-full",
        earned ? `${color} text-white shadow-sm` : "bg-locked text-white",
      ].join(" ")}
    >
      {earned ? <Icon className="size-8" strokeWidth={2} /> : <Lock className="size-7" strokeWidth={2} />}
    </span>
  );
}
