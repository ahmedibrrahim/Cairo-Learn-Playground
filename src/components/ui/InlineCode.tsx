import type { ReactNode } from "react";

// A block name, button name, file name or value from the (English)
// playground, written inside a sentence, e.g. "add a `Delay` block".
// It always reads left-to-right, even on Arabic pages (brand kit section 4.4),
// and uses the code font. whitespace-pre keeps each name in one piece on one
// line (a block name or a Morse code split over two lines is hard to read)
// and keeps spaces exactly as written, such as the gaps between Morse letters.
export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code
      dir="ltr"
      className="whitespace-pre rounded-sm border border-line bg-mist px-1.5 py-0.5 font-mono text-[0.875em] text-ink"
    >
      {children}
    </code>
  );
}
