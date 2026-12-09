type Props = {
  name: string;
  /** The picture's address, or null until the drawing exists. */
  imageUrl: string | null;
  /** 32 px ("sm"), 48 px ("md") or 64 px ("lg"). */
  size?: "sm" | "md" | "lg";
};

const SIZES = {
  sm: "size-8 text-base",
  md: "size-12 text-xl",
  lg: "size-16 text-2xl",
};

// The first letter of the LAST word of the name. Many friends have a family
// title first ("Khalto Mona", "Khalo Khaled"), so the first word would give
// them the same letter; the last word gives each one their own.
function initialOf(name: string): string {
  return name.trim().split(/\s+/).at(-1)?.charAt(0) ?? "";
}

// The round picture of a mission's friend (e.g. Laila), used in the story,
// on the mission cards and in the Maker Journal. Until the drawing exists it
// shows a letter of the name (see initialOf) in white on a Teal 700 circle,
// in the brand's illustration style (section 6.2). Pictures of people are
// never mirrored.
export function FriendAvatar({ name, imageUrl, size = "md" }: Props) {
  const box = SIZES[size];
  if (imageUrl) {
    return (
      // A plain <img>: avatar files have no fixed size we could give next/image.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={imageUrl} alt="" className={`${box} shrink-0 rounded-full bg-brand-50 object-cover`} />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${box} grid shrink-0 place-items-center rounded-full bg-brand-700 font-display font-bold text-white`}
    >
      {initialOf(name)}
    </span>
  );
}
