"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const NAV_TABS = [
  {
    href: "/",
    label: "Problems",
    match: (p: string) => p === "/" || p.startsWith("/problems"),
    icon: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  },
  {
    href: "/patterns",
    label: "Patterns",
    match: (p: string) => p.startsWith("/patterns"),
    icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  },
  {
    href: "/quiz",
    label: "Quiz",
    match: (p: string) => p.startsWith("/quiz"),
    icon: "M13 2 4 14h7l-1 8 9-12h-7l1-8Z",
  },
  {
    href: "/data-structures",
    label: "Data Structures",
    match: (p: string) => p.startsWith("/data-structures"),
    icon: "M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5M3 18l9 5 9-5",
  },
];

/** Thumb-reachable tab bar shown below the `md` breakpoint. */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Primary mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="grid h-14 grid-cols-4">
        {NAV_TABS.map((tab) => {
          const active = tab.match(pathname);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium leading-none transition-colors",
                  active ? "text-accent" : "text-muted active:text-fg",
                )}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={tab.icon} />
                </svg>
                <span className="whitespace-nowrap">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
