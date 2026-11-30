import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";

import { gradeLabel } from "@/content/groups";
import { difficultyLabel, tasksByGroup } from "@/content/tasks";
import { cn } from "@/lib/utils";

/** All example tasks, grouped by grade. Grades are always in view. */
export function TaskList() {
  return (
    <div className="space-y-12">
      {tasksByGroup().map(({ group, tasks }) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-title`}
          className="scroll-mt-6"
        >
          <h2
            id={`${group.id}-title`}
            className="flex flex-wrap items-center gap-x-3 gap-y-1"
          >
            <span
              className={cn(
                "inline-flex min-h-10 items-center rounded-full px-4 text-[1.375rem] font-semibold",
                group.tone,
              )}
            >
              {gradeLabel(group)}
            </span>
            <span className="text-lg font-medium text-ink-soft">
              {group.name}, {group.ages}
            </span>
          </h2>

          <ul className="mt-3 divide-y divide-line border-y border-line">
            {tasks.map((task) => (
              <li key={task.slug}>
                <Link
                  href={`/tasks/${task.slug}` as Route}
                  className="group flex min-h-20 items-center gap-4 py-3 pr-2 hover:bg-mist sm:gap-5"
                >
                  <span className="grid size-16 shrink-0 place-items-center rounded-xl border border-line bg-paper p-1">
                    <Image
                      src={task.icon.src}
                      alt=""
                      width={task.icon.width}
                      height={task.icon.height}
                      className="max-h-full w-auto object-contain"
                    />
                  </span>
                  <span className="min-w-0 flex-1 font-display text-[1.1875rem] font-semibold group-hover:text-sky group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                    {task.title}
                  </span>
                  <span className="shrink-0 text-base text-ink-soft">
                    {difficultyLabel[task.difficulty]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
