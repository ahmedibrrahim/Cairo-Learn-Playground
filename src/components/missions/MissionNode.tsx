import { Check, Lock } from "lucide-react";
import type { MissionStatus } from "@/lib/progress/missionStatus";

type Props = {
  status: MissionStatus;
  /** The mission's short code, e.g. "E2". */
  code: string;
  /** true for the learner's next mission: it gets a soft teal halo. */
  isNext: boolean;
};

// The round stop on the mission trail. It follows the brand kit's "Steps"
// recipe (section 7.7), made bigger (48 px) because it is the main shape
// of the trail:
// - done: filled Teal 700 with a white check (5.2:1, easy to see),
// - open (ready or in progress): white with a Teal 700 border and the code,
// - locked or coming soon: the "locked" colour with a white lock.
// It is decoration only (aria-hidden): the card beside it says the status
// in words, so colour is never the only clue (section 9).
export function MissionNode({ status, code, isNext }: Props) {
  const isOpen = status === "ready" || status === "inProgress";
  const look =
    status === "done"
      ? "border-brand-700 bg-brand-700 text-white"
      : isOpen
        ? "border-brand-700 bg-surface text-brand-700"
        : "border-locked bg-locked text-white";

  return (
    <span
      aria-hidden="true"
      className={[
        "relative grid size-12 shrink-0 place-items-center rounded-full border-2 font-display text-sm font-bold",
        look,
        isNext ? "ring-4 ring-brand-100" : "",
      ].join(" ")}
    >
      {status === "done" ? <Check className="size-6" /> : isOpen ? code : <Lock className="size-5" />}
    </span>
  );
}
