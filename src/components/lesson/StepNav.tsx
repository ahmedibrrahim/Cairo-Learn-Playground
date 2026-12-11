import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";

type NavLink = { href: string; label: string } | null;

// Back and Next buttons at the bottom of a lesson page.
// The arrows are mirrored in Arabic (rtl:-scale-x-100) because "forward"
// points left on a right-to-left page. Lucide icons are hidden from screen
// readers automatically, so only the button's words are read out.
export function StepNav({ previous, next }: { previous: NavLink; next: NavLink }) {
  return (
    <nav className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
      {previous ? (
        <Link href={previous.href} className={buttonClasses({ variant: "secondary" })}>
          <ArrowLeft className="size-5 shrink-0 rtl:-scale-x-100" />
          {previous.label}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className={buttonClasses()}>
          {next.label}
          <ArrowRight className="size-5 shrink-0 rtl:-scale-x-100" />
        </Link>
      )}
    </nav>
  );
}
