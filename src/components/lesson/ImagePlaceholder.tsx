import { ImageIcon } from "lucide-react";

// Shown instead of a picture that hasn't been made yet.
// It uses <span>s (not <div>s) because Markdown puts pictures inside
// paragraphs, and a <div> is not allowed inside a <p>.
export function ImagePlaceholder({ alt, label }: { alt: string; label: string }) {
  return (
    <span
      role="img"
      aria-label={alt}
      className="my-4 flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-6 text-center text-neutral-600"
    >
      <ImageIcon className="size-10 text-neutral-400" />
      <span className="text-sm font-bold uppercase text-neutral-500">{label}</span>
      <span className="max-w-md">{alt}</span>
    </span>
  );
}
