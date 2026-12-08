import { redirect } from "@/i18n/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { kitHref } from "@/lib/content/lessonFlow";
import { listKits } from "@/lib/content/loadContent";

// /learn has no page of its own yet: send learners to the first kit's missions.
export default async function LearnPage() {
  redirect({ href: kitHref(listKits()[0]), locale: await currentLocale() });
}
