import Image from "next/image";
import Link from "next/link";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { Disclosure } from "@/components/ui/disclosure";
import { GradeChip, Tag } from "@/components/ui/grade-chip";
import { attribution } from "@/content/attribution";
import { getGroup, gradeLabel } from "@/content/groups";
import { difficultyLabel, type Task, tasks, topicLabel } from "@/content/tasks";
import { cn } from "@/lib/utils";

/** A full task page: story, question, options, and a closed answer box. */
export function TaskView({ task }: { task: Task }) {
  const group = getGroup(task.group);
  const index = tasks.findIndex((t) => t.slug === task.slug);
  const prev = tasks[index - 1];
  const next = tasks[index + 1];

  return (
    <article>
      <PageBand
        title={task.title}
        above={
          <nav aria-label="Зам" className="mb-4 text-base">
            <ol className="flex flex-wrap items-center gap-x-2 text-ink-soft">
              <li>
                <Link
                  href="/tasks"
                  className="underline underline-offset-4 hover:text-sky"
                >
                  Бодлого
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href={`/tasks#${group.id}`}
                  className="underline underline-offset-4 hover:text-sky"
                >
                  {gradeLabel(group)}
                </Link>
              </li>
            </ol>
          </nav>
        }
      >
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <GradeChip group={group} showName />
          <Tag>Хүндрэл: {difficultyLabel[task.difficulty]}</Tag>
          {task.topics?.map((code) => (
            <Tag key={code}>{topicLabel[code]}</Tag>
          ))}
        </div>
      </PageBand>

      <Container className="pt-10">
        <div className="prose-mn">{task.body}</div>

        <section
          aria-labelledby="question"
          className="mt-10 max-w-[44rem] rounded-2xl border border-line p-5 sm:p-7"
        >
          <h2
            id="question"
            className="text-[1.375rem] leading-snug font-semibold"
          >
            {task.question}
          </h2>

          {task.options && (
            <ol className="mt-5 space-y-3">
              {task.options.map((option) => (
                <li key={option.key} className="flex items-start gap-4">
                  <OptionKey>{option.key}</OptionKey>
                  <span className="min-w-0 pt-1 [overflow-wrap:anywhere]">
                    {option.content}
                  </span>
                </li>
              ))}
            </ol>
          )}

          {task.optionPictures && (
            <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {task.optionPictures.map(({ key, image }) => (
                <li
                  key={key}
                  className="flex items-center justify-center rounded-xl border border-line bg-paper p-2"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 640px) 160px, 45vw"
                    className="h-auto w-full max-w-[12rem]"
                  />
                </li>
              ))}
            </ol>
          )}
        </section>

        <Disclosure
          tone="gold"
          summary="Хариулт ба тайлбарыг харах"
          className="mt-6 max-w-[44rem]"
        >
          <div className="prose-mn">
            <p className="text-xl">
              <strong>
                Зөв хариулт:
                {task.answer.key ? ` ${task.answer.key}.` : ""}
              </strong>{" "}
              {task.answer.text}
            </p>
            {task.solution}
            <h3>Энэ бол информатик!</h3>
            {task.informatics}
            {task.ownSolution && (
              <p className="text-base text-ink-soft">
                bebras.org энэ бодлогын тайлбарыг нийтлээгүй тул тайлбарыг бид
                бичив.
              </p>
            )}
          </div>
        </Disclosure>

        <nav
          aria-label="Бусад бодлого"
          className="mt-14 grid max-w-[44rem] gap-3 sm:grid-cols-2"
        >
          {prev ? <Neighbour task={prev} label="Өмнөх бодлого" /> : <span />}
          {next && <Neighbour task={next} label="Дараагийн бодлого" alignEnd />}
        </nav>

        <p className="mt-10 max-w-[44rem] text-base text-ink-soft">
          Эх бодлого: «{task.original}»,{" "}
          <a
            href={attribution.tasksUrl}
            className="underline underline-offset-4"
          >
            bebras.org
          </a>
          . Орчуулга{" "}
          <a
            href={attribution.licenseUrl}
            className="underline underline-offset-4"
          >
            {attribution.license}
          </a>{" "}
          лицензтэй.
        </p>
      </Container>
    </article>
  );
}

function OptionKey({ children }: { children: string }) {
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-base font-semibold">
      {children}
    </span>
  );
}

function Neighbour({
  task,
  label,
  alignEnd = false,
}: {
  task: Task;
  label: string;
  alignEnd?: boolean;
}) {
  const group = getGroup(task.group);
  return (
    <Link
      href={`/tasks/${task.slug}`}
      className={cn(
        "group flex items-center gap-4 rounded-2xl bg-mist p-4 hover:bg-sky-soft",
        alignEnd && "sm:flex-row-reverse sm:text-right",
      )}
    >
      <Image
        src={task.icon.src}
        alt=""
        width={task.icon.width}
        height={task.icon.height}
        className="size-14 shrink-0 rounded-lg bg-paper object-contain p-1"
      />
      <span className="min-w-0">
        <span className="block text-sm text-ink-soft">
          {label}, {gradeLabel(group)}
        </span>
        <span className="block font-display text-lg font-semibold group-hover:text-sky">
          {task.title}
        </span>
      </span>
    </Link>
  );
}
