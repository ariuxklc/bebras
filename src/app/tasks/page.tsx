import type { Metadata } from "next";

import { CategoryCards } from "@/components/home/category-cards";
import { SectionPage } from "@/components/section/section-page";
import { TaskList } from "@/components/tasks/task-list";

export const metadata: Metadata = {
  title: "Жишээ бодлого",
  description:
    "Бебрасын жишээ бодлого монгол хэлээр: 1–12 дугаар анги, зөв хариулт, бодолт, тайлбартай.",
};

export default function TasksPage() {
  return (
    <SectionPage
      section="tasks"
      current="/tasks"
      title="Жишээ бодлого"
      lead="Өөрийгөө сориорой! Өөрийн ангийн жишээ бодлогуудыг бодоорой."
    >
      <h2 className="text-[1.5rem] font-semibold">
        Чи хэддүгээр ангид сурдаг вэ?
      </h2>
      <div className="mt-4">
        <CategoryCards onTasksPage />
      </div>
      <div className="mt-12">
        <TaskList />
      </div>
    </SectionPage>
  );
}
