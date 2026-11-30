import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { TaskList } from "@/components/tasks/task-list";
import { tasks } from "@/content/tasks";

export const metadata: Metadata = {
  title: "Жишээ бодлого",
  description:
    "Бебрас сорилгын албан ёсны жишээ бодлогууд монгол хэлээр: 1–12-р анги, хариулт ба тайлбартай.",
};

export default function TasksPage() {
  return (
    <SectionPage
      section="tasks"
      current="/tasks"
      title="Жишээ бодлого"
      lead={`bebras.org-д нийтэлсэн ${tasks.length} жишээ бодлого, монгол хэлээр. Эхлээд өөрөө бодоод, дараа нь хариултаа шалгаарай.`}
    >
      <TaskList />
    </SectionPage>
  );
}
