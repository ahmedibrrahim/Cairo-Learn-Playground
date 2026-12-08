import type { ReactNode } from "react";
import type { TrailStatus } from "@/lib/progress/trailStatus";
import { TrailNode } from "./TrailNode";

type Props = {
  status: TrailStatus;
  /** What the round stop shows when open: a mission code ("E2") or a theme number ("1"). */
  label: string;
  /** true for the learner's next stop: it gets a soft teal halo. */
  isNext: boolean;
  /** true for the last stop: no path is drawn below it. */
  isLast: boolean;
  /** The card shown beside the stop. */
  children: ReactNode;
};

// One stop on a trail: an item of an ordered list (<ol>) with the round
// stop, the card beside it, and the path down to the next stop. Used by both
// the theme trail and the mission trail, so they look the same.
export function TrailStop({ status, label, isNext, isLast, children }: Props) {
  return (
    <li className={`relative flex gap-3 sm:gap-5 ${isLast ? "" : "pb-6"}`}>
      {/* The path from this stop down to the next one: solid teal after a
          finished stop, dashed grey ahead. "start" puts it on the left in
          English and on the right in Arabic. It starts under the stop
          (12 px + 48 px from the top) and reaches the next stop. */}
      {!isLast && (
        <span
          aria-hidden="true"
          className={[
            "absolute start-[23px] top-[3.75rem] -bottom-3 border-s-2",
            status === "done" ? "border-brand-700" : "border-dashed border-line-strong",
          ].join(" ")}
        />
      )}
      <div className="pt-3">
        <TrailNode status={status} label={label} isNext={isNext} />
      </div>
      {children}
    </li>
  );
}
