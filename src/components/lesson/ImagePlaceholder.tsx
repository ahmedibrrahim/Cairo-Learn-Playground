import { ImageIcon } from "lucide-react";

// Shown instead of a picture that hasn't been made yet.
// It uses <span>s (not <div>s) because Markdown puts pictures inside
// paragraphs, and a <div> is not allowed inside a <p>.
// The label is in sentence case with no letter-spacing: the brand kit allows
// capitals only on tiny labels, and never spaces out Arabic letters.
export function ImagePlaceholder({ alt, label }: { alt: string; label: string }) {
  return (
    <span
      role="img"
      aria-label={alt}
      className="my-4 flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-line-strong bg-mist p-6 text-center text-muted"
    >
      <ImageIcon className="size-10" />
      <span className="text-sm font-semibold">{label}</span>
      <span className="max-w-md">{alt}</span>
    </span>
  );
}
