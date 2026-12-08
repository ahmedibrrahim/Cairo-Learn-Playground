// A progress bar with words next to it, like "2 of 5 steps done"
// (brand kit section 7.7): a light teal track with a bright teal fill.
//
// Screen readers read the words. The bar only shows the same thing as a
// picture, so it is hidden from them (aria-hidden) to avoid saying it twice.
// In Arabic the bar fills from the right by itself, because the page is
// right-to-left.

type Props = {
  value: number;
  max: number;
  /** The words shown next to the bar. */
  label: string;
  /** true on the dark Ink band: a white 10% track and light text (section 7.7). */
  onDark?: boolean;
};

export function ProgressBar({ value, max, label, onDark = false }: Props) {
  // Keep the fill between 0% and 100%, even if the numbers are unexpected.
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  return (
    <div className="flex items-center gap-3">
      {/* 10 px tall: the kit's height for lesson progress. */}
      <div
        aria-hidden="true"
        className={`h-2.5 flex-1 overflow-hidden rounded-full ${onDark ? "bg-white/10" : "bg-brand-50"}`}
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-250"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className={`shrink-0 text-sm font-medium ${onDark ? "text-white/80" : "text-muted"}`}>
        {label}
      </span>
    </div>
  );
}
