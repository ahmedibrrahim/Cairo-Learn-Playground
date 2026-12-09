"use client";

import { useTranslations } from "next-intl";
import { FriendAvatar } from "@/components/story/FriendAvatar";
import type { Friend } from "@/lib/content/types";

// The friend a mission helps, on its trail card: a small round picture and
// "Help Laila". Open and locked missions both show it, so learners can see
// who they will meet next.
export function MissionFriend({ friend }: { friend: Friend }) {
  const t = useTranslations("MissionMap");
  return (
    <p className="mt-3 flex items-center gap-2 font-medium">
      <FriendAvatar name={friend.name} imageUrl={friend.avatarUrl} size="sm" />
      {t("helpFriend", { name: friend.name })}
    </p>
  );
}
