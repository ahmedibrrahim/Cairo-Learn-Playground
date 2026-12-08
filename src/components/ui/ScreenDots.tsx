type Props = {
  total: number;
  /** The screen being shown, counting from 0. */
  current: number;
};

// A row of small dots showing where you are in a set of screens (story
// cards, reflection questions): one dot per screen, the current one
// stretched into a short Teal 700 pill, earlier ones Teal 700, later ones
// light. It is decoration only (aria-hidden): the page also says
// "Card 2 of 5" in words for screen readers. In Arabic the row starts on
// the right, like the reading direction.
export function ScreenDots({ total, current }: Props) {
  return (
    <div aria-hidden="true" className="flex items-center gap-1.5">
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={[
            "h-2 rounded-full transition-all",
            index === current ? "w-6 bg-brand-700" : "w-2",
            index < current ? "bg-brand-700" : index > current ? "bg-line-strong" : "",
          ].join(" ")}
        />
      ))}
    </div>
  );
}
