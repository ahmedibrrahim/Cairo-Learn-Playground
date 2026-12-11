"use client";

import { useTranslations } from "next-intl";
import { usePhoto, type PhotoSlot } from "@/lib/progress/photos";

type Props = {
  projectId: string;
  slot: PhotoSlot;
  /** What the photo shows, for learners who can't see it. */
  alt: string;
  /** Size and spacing only, e.g. "max-h-40". */
  className?: string;
};

// One of the learner's own photos, to look at (PhotoPicker adds and changes
// them). Photos stay on the device they were added on, so on another device a
// short line says why the picture isn't there.
export function SavedPhoto({ projectId, slot, alt, className = "" }: Props) {
  const t = useTranslations("Photo");
  const photo = usePhoto(projectId, slot);

  if (photo.status === "ready") {
    return (
      // A plain <img>: the picture is in the browser, so next/image can't prepare it.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo.url}
        alt={alt}
        className={`block h-auto w-auto max-w-full rounded-lg border border-line ${className}`}
      />
    );
  }
  // Still loading: show nothing for a moment, rather than "not here".
  return photo.status === "none" ? <span className="block font-normal text-ink-3">{t("notHere")}</span> : null;
}
