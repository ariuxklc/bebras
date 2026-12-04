import type { Route } from "next";
import Link from "next/link";

import { ageGroups, anchor, categoryLabel, gradeLabel } from "@/content/groups";
import { cn } from "@/lib/utils";

/**
 * The six categories as cards in their pale brand colours (BR03 «Ангийн
 * зургаан ангилал»): the grade in bold, then «Жишээ бодлого». Each card leads
 * to that grade's tasks. One column on phones, three by two on wide screens.
 */
export function CategoryCards({
  onTasksPage = false,
}: {
  /** On the task list itself the cards jump down to each grade. */
  onTasksPage?: boolean;
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {ageGroups.map((group) => (
        <li key={group.id}>
          <Link
            href={
              (onTasksPage
                ? `#${anchor(group)}`
                : `/tasks#${anchor(group)}`) as Route
            }
            className={cn(
              "group flex h-full items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 transition-shadow hover:shadow-[0_6px_16px_-10px_rgb(18_59_112/0.6)]",
              group.tone,
              group.edge,
            )}
          >
            <span>
              <span className="block font-display text-sm font-semibold text-ink">
                {categoryLabel(group)}
              </span>
              <span className="mt-0.5 block font-display text-[1.375rem] leading-tight font-bold">
                {gradeLabel(group)}
              </span>
              <span className="mt-1 block font-display text-base font-medium text-ink group-hover:underline group-hover:underline-offset-4">
                Жишээ бодлого
              </span>
            </span>
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              className="size-6 shrink-0 transition-transform group-hover:translate-x-0.5"
              fill="none"
            >
              <path
                d="M7.5 4.5L13 10l-5.5 5.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}
