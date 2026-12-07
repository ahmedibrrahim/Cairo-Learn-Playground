import { redirect } from "@/i18n/navigation";
import { currentLocale } from "@/i18n/currentLocale";

// /learn has no page of its own yet: send learners to the first pathway.
export default async function LearnPage() {
  redirect({ href: "/learn/intro", locale: await currentLocale() });
}
