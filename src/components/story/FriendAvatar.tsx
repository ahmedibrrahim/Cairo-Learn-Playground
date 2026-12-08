type Props = {
  name: string;
  /** The picture's address, or null until the drawing exists. */
  imageUrl: string | null;
  /** 48 px ("md") or 64 px ("lg"). */
  size?: "md" | "lg";
};

// The round picture of a mission's friend (e.g. Laila), used in the story
// and in the Maker Journal. Until the drawing exists it shows the first
// letter of the name in white on a Teal 700 circle, in the brand's
// illustration style (section 6.2). Pictures of people are never mirrored.
export function FriendAvatar({ name, imageUrl, size = "md" }: Props) {
  const box = size === "lg" ? "size-16 text-2xl" : "size-12 text-xl";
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
      {name.charAt(0)}
    </span>
  );
}
