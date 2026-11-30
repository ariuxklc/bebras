import type { Route } from "next";
import Link from "next/link";

import { ageGroups } from "@/content/groups";
import { cn } from "@/lib/utils";

/**
 * The six age groups as a staircase: each grade a step higher, warm to cool.
 * Every grade is printed; each step links to that grade's tasks.
 */
export function GradeLadder() {
  return (
    <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:items-end lg:gap-2 lg:border-b-4 lg:border-bark">
      {ageGroups.map((group, i) => (
        <li key={group.id} className="lg:flex-1">
          <Link
            href={`/tasks#${group.id}` as Route}
            className={cn(
              "flex h-32 flex-col justify-between rounded-xl p-4 transition-[filter] hover:brightness-110",
              "lg:h-[var(--step)] lg:rounded-b-none",
              group.tone,
            )}
            style={{ "--step": `${9 + i * 1.4}rem` } as React.CSSProperties}
          >
            <span>
              <span className="block font-display text-[2rem] leading-none font-bold">
                {group.grades}
              </span>
              <span className="mt-1 block font-display text-base font-medium">
                анги
              </span>
            </span>
            <span className="text-[0.9375rem] leading-snug">
              <span className="block font-display font-semibold">
                {group.name}
              </span>
              <span className="block opacity-90">{group.ages}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
