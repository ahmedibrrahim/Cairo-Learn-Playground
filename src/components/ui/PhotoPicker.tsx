"use client";

import { Camera, Check, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { removePhoto, savePhoto, shrinkPhoto, usePhoto, type PhotoSlot } from "@/lib/progress/photos";
import { SavedPhoto } from "./SavedPhoto";

type Props = {
  projectId: string;
  slot: PhotoSlot;
  /** What the photo shows, for learners who can't see it. */
  alt: string;
  /** Runs after a photo is saved (true) or removed (false). */
  onChange?: (hasPhoto: boolean) => void;
};

type Status = "idle" | "saving" | "saved" | "cantOpen" | "cantSave" | "cantRemove";

// Adds one photo: choose it, see it, change it or remove it. On a phone or
// tablet the browser offers the camera too. A photo is always optional, and
// it is kept on this device (see photos.ts).
export function PhotoPicker({ projectId, slot, alt, onChange }: Props) {
  const t = useTranslations("Photo");
  const hasPhoto = usePhoto(projectId, slot).status === "ready";
  const [status, setStatus] = useState<Status>("idle");
  const fileInput = useRef<HTMLInputElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);

  async function add(file: File) {
    setStatus("saving");
    let photo: Blob;
    try {
      photo = await shrinkPhoto(file);
    } catch {
      return setStatus("cantOpen");
    }
    try {
      await savePhoto(projectId, slot, photo);
    } catch {
      return setStatus("cantSave");
    }
    onChange?.(true);
    setStatus("saved");
  }

  async function remove() {
    try {
      await removePhoto(projectId, slot);
    } catch {
      return setStatus("cantRemove");
    }
    onChange?.(false);
    setStatus("idle");
    // This button disappears with the photo: move the keyboard to the other one.
    addButton.current?.focus();
  }

  const hasProblem = status === "cantOpen" || status === "cantSave" || status === "cantRemove";

  return (
    <div>
      {hasPhoto && <SavedPhoto projectId={projectId} slot={slot} alt={alt} className="mb-3 max-h-72" />}

      {/* The browser's own file box can't be styled or translated, so it is
          hidden, and our button opens it. */}
      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = ""; // so the same picture can be chosen again
          if (file) add(file);
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          ref={addButton}
          type="button"
          onClick={() => status !== "saving" && fileInput.current?.click()}
          className={buttonClasses({ variant: "secondary" })}
        >
          <Camera className="size-5" />
          {hasPhoto ? t("change") : t("add")}
        </button>
        {hasPhoto && (
          <button type="button" onClick={remove} className={buttonClasses({ variant: "ghost" })}>
            <Trash2 className="size-5" />
            {t("remove")}
          </button>
        )}
      </div>

      {/* aria-live: screen readers announce what happened. */}
      <div aria-live="polite">
        {status === "saving" && <p className="mt-3 text-base text-muted">{t("saving")}</p>}
        {status === "saved" && hasPhoto && (
          <p className="mt-3 flex items-center gap-2 text-base font-semibold text-brand-700">
            <Check className="size-5 shrink-0" />
            {t("saved")}
          </p>
        )}
        {/* Soft orange, never red: nothing the learner did is wrong. */}
        {hasProblem && (
          <p className="mt-3 rounded-lg border border-warning/25 bg-warning-bg px-4 py-3 text-base text-warning">
            {t(status)}
          </p>
        )}
      </div>

      <p className="mt-3 text-sm text-muted">{t("staysHere")}</p>
    </div>
  );
}
