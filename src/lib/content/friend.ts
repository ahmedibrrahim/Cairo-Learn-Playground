import type { Locale } from "@/i18n/routing";
import { getStory, listImages, type ProjectRef } from "./loadContent";
import type { Friend, ProjectConfig } from "./types";
import { imageBaseUrl } from "./urls";

/**
 * The friend a mission helps (from its story.json), in the page's language,
 * or null if the mission has no story. Used by the mission cards on the
 * trail and by the Maker Journal, so both always show the same friend.
 * The picture's address is null until the drawing is in images/.
 */
export function getFriend(ref: ProjectRef, project: ProjectConfig, locale: Locale): Friend | null {
  const story = project.hasStory ? getStory(ref, locale) : null;
  if (!story) return null;
  const { name, avatar } = story.character;
  return {
    name,
    avatarUrl: listImages(ref).includes(avatar) ? `${imageBaseUrl(ref)}/${avatar}` : null,
  };
}
