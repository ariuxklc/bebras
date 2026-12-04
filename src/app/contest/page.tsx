import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { TaskChip } from "@/components/tasks/task-chip";
import { ageGroups, anchor, categoryLabel } from "@/content/groups";
import { tasks } from "@/content/tasks";
import { ordinalSuffix } from "@/lib/mn";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ангилал",
  description:
    "Бебрасын сорилгын зургаан ангилал: 1–2 дугаар ангиас 11–12 дугаар анги хүртэл, жишээ бодлоготой.",
};

export default function CategoriesPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest"
      title="Ангилал"
      lead="Сурагчид өөрийн ангийн ангилалд тохирсон бодлого бодно."
    >
      <ol className="max-w-[48rem] divide-y divide-line border-y border-line">
        {ageGroups.map((group) => {
          const examples = tasks.filter((t) => t.group === group.id);
          return (
            <li
              key={group.id}
              id={anchor(group)}
              className="flex gap-5 py-5 sm:gap-7"
            >
              <div
                className={cn(
                  "flex size-20 shrink-0 flex-col items-center justify-center self-start rounded-xl border-2 sm:size-24",
                  group.tone,
                  group.edge,
                )}
              >
                <span className="font-display text-2xl leading-none font-bold sm:text-[1.75rem]">
                  {group.from}–{group.to}
                </span>
                <span className="mt-1 font-display text-sm font-medium">
                  {ordinalSuffix(group.to)} анги
                </span>
              </div>
              <div className="min-w-0">
                <h2 className="text-2xl font-semibold">
                  {categoryLabel(group)}
                </h2>
                <p className="mt-1 max-w-[52ch]">
                  <span className="text-ink-soft">Жишээ сэдэв:</span>{" "}
                  {group.about}
                </p>
                <p className="mt-3 text-base text-ink-soft">Жишээ бодлого:</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {examples.map((t) => (
                    <li key={t.slug} className="max-w-full">
                      {/* The grade is already on this row. */}
                      <TaskChip task={t} showGrade={false} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </SectionPage>
  );
}
