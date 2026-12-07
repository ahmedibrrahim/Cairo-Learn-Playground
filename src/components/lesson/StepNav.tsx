import { Link } from "@/i18n/navigation";

type NavLink = { href: string; label: string } | null;

// Back and Next buttons at the bottom of a lesson page. The arrows flip in
// Arabic (rtl:) because "forward" points left in a right-to-left page.
export function StepNav({ previous, next }: { previous: NavLink; next: NavLink }) {
  return (
    <nav className="mt-10 flex items-center justify-between gap-4 border-t border-neutral-200 pt-6">
      {previous ? (
        <Link
          href={previous.href}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-brand-dark px-5 font-bold text-brand-dark hover:bg-brand/10"
        >
          <Arrow className="rotate-180 rtl:rotate-0" />
          {previous.label}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          href={next.href}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-dark px-6 font-bold text-white hover:bg-brand-dark/90"
        >
          {next.label}
          <Arrow className="rtl:rotate-180" />
        </Link>
      )}
    </nav>
  );
}

function Arrow({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className={`size-5 ${className}`}>
      <path d="M7.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4-1.4L11.6 10 7.3 5.7a1 1 0 0 1 0-1.4Z" />
    </svg>
  );
}
