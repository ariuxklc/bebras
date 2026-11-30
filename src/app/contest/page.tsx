import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { TaskChip } from "@/components/tasks/task-chip";
import { ageGroups } from "@/content/groups";
import { tasks } from "@/content/tasks";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ангилал",
  description:
    "Бебрас сорилгын зургаан ангилал: 1–2-р ангиас 11–12-р анги хүртэл, нас, жишээ бодлоготой.",
};

export default function CategoriesPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest"
      title="Ангилал"
      lead="Бебрас сорилго насаар нь зургаан ангилалд хуваагддаг. Ангилал бүр өөрийн бодлоготой."
    >
      <ol className="max-w-[48rem] divide-y divide-line border-y border-line">
        {ageGroups.map((group) => {
          const examples = tasks.filter((t) => t.group === group.id);
          return (
            <li
              key={group.id}
              id={group.id}
              className="flex gap-5 py-5 sm:gap-7"
            >
              <div
                className={cn(
                  "flex size-20 shrink-0 flex-col items-center justify-center self-start rounded-xl sm:size-24",
                  group.tone,
                )}
              >
                <span className="font-display text-2xl leading-none font-bold sm:text-[1.75rem]">
                  {group.grades}
                </span>
                <span className="mt-1 font-display text-sm font-medium">
                  анги
                </span>
              </div>
              <div className="min-w-0">
                <h2 className="flex flex-wrap items-baseline gap-x-3 text-xl font-semibold">
                  {group.name}
                  <span className="font-sans text-base font-normal text-ink-soft">
                    {group.numeral} ангилал, {group.ages}
                  </span>
                </h2>
                <p className="mt-1 max-w-[52ch]">{group.about}</p>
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

      <div className="prose-mn mt-10">
        <h2>Ангиллыг хэн тогтоодог вэ?</h2>
        <p>
          Зургаан ангиллыг олон улсын Бебрас нийгэмлэг санал болгодог. Орон бүр
          ангиллаа өөрийн сургуулийн системд тааруулж болох бөгөөд бүх ангиллыг
          явуулах албагүй. Хамгийн бага насны ангиллыг цөөн орон л явуулдаг.
        </p>
        <p>
          Монгол Улсад 1-р ангийнхан 6 настайгаасаа сурдаг тул олон улсын
          ангиллын анги, нас хоёр бараг яг таардаг. Монголд аль ангиллыг
          явуулахыг үндэсний зохион байгуулагч зарлана.
        </p>
      </div>
    </SectionPage>
  );
}
