"use client";

// A menu link in the site header. It is highlighted while the learner is in
// its section, for example "Learn" on every /learn/... page.
// It is a client component ("use client") because it needs the current page
// address, which changes in the browser as the learner moves around.

import type { ReactNode } from "react";
import { Link, usePathname } from "@/i18n/navigation";

type Props = {
  href: string;
  /** The part of the address this link stands for, e.g. "/learn". */
  section: string;
  children: ReactNode;
};

export function NavLink({ href, section, children }: Props) {
  const pathname = usePathname(); // the current path without /en or /ar
  const inSection = pathname === section || pathname.startsWith(`${section}/`);

  return (
    <Link
      href={href}
      // Tells screen readers where the learner is: "page" on the link's own
      // page, "true" anywhere else in its section.
      aria-current={pathname === href ? "page" : inSection ? "true" : undefined}
      className={[
        "inline-flex min-h-11 items-center rounded-full px-4 font-semibold transition-colors",
        // On the dark band: white at 88% normally, full white on a soft
        // white pill when active (brand kit section 7.3).
        inSection
          ? "bg-white/10 text-white hover:bg-white/20"
          : "text-white/88 hover:bg-white/10 hover:text-white",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}
