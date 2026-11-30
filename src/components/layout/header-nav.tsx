"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

function isActive(href: string, pathname: string | null) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Main menu. On phones it is a native <details> disclosure, so it opens even
 * before JavaScript has loaded.
 */
function Nav({ pathname }: { pathname: string | null }) {
  const menu = useRef<HTMLDetailsElement>(null);

  // Close the phone menu after navigating to another page.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  return (
    <nav aria-label="Үндсэн цэс" className="contents">
      <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
        {siteConfig.nav.map((item) => {
          const active = isActive(item.href, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href as Route}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-12 items-center rounded-lg px-2.5 font-display text-base font-medium whitespace-nowrap transition-colors xl:px-3 xl:text-[1.0625rem]",
                  "after:absolute after:inset-x-2.5 after:bottom-1 after:h-[3px] after:rounded-full xl:after:inset-x-3",
                  active
                    ? "text-sky after:bg-beaver"
                    : "text-ink hover:bg-mist hover:text-sky",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <details ref={menu} className="group lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-xl px-3 font-display font-medium text-ink ring-1 ring-line ring-inset hover:bg-mist [&::-webkit-details-marker]:hidden">
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none">
            <path
              className="group-open:hidden"
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              className="hidden group-open:block"
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          Цэс
        </summary>
        <ul className="absolute inset-x-0 top-full border-y border-line bg-paper px-5 py-2 shadow-[0_12px_24px_-16px_rgba(24,38,74,0.35)] sm:px-8">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <li key={item.href}>
                <Link
                  href={item.href as Route}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center rounded-xl border-l-4 px-4 font-display text-lg font-medium",
                    active
                      ? "border-beaver bg-mist text-sky"
                      : "border-transparent text-ink hover:bg-mist",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </details>
    </nav>
  );
}

export function HeaderNav() {
  const pathname = usePathname();
  return <Nav pathname={pathname} />;
}

/** Shown while the pathname is unknown: the same menu, no active item. */
export function HeaderNavFallback() {
  return <Nav pathname={null} />;
}
