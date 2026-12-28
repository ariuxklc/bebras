"use client";

import Link from "next/link";
import { Fragment } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  registration,
  type RegistrationStatus,
  schedule,
  splitMinutes,
} from "@/config/registration";
import { cn } from "@/lib/utils";

import { useOnTaskPage } from "./use-on-task-page";
import {
  useMinutesLeft,
  useRegistrationStatus,
} from "./use-registration-status";

/** What the strip says at each stage of the schedule. */
const messages: Record<RegistrationStatus, string> = {
  before: `Бүртгэл ${schedule.opens}-нд эхэлнэ`,
  open: `Бүртгэл ${schedule.closing}`,
  closed: `Сорилго ${schedule.contestShort}-нд ${registration.contestAt} цагт цахимаар болно`,
  contest: "Сорилго болж байна",
  after: schedule.results,
  results: "Сорилгын хариу гарлаа",
};

/**
 * The strip above the menu: what is next in the schedule, with the time left
 * while registration is open. It follows the date in the visitor's browser, so
 * it changes over on its own at every stage.
 */
export function DeadlineBanner({ built }: { built: RegistrationStatus }) {
  const status = useRegistrationStatus(built);
  const minutes = useMinutesLeft();
  const onTaskPage = useOnTaskPage();

  if (onTaskPage) return null;

  // From the close of registration to the end of the contest, and for the
  // results, students sign in on the contest site. On the contest days and
  // with the results phones have it in the bar at the bottom instead.
  const results = status === "results";
  const contestSite =
    (status === "closed" || status === "contest" || results) &&
    registration.contestUrl;

  return (
    <aside className="bg-gold text-ink">
      <Container className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <Link
            href="/register"
            className="font-display text-[0.9375rem] font-bold hover:underline hover:underline-offset-4 sm:text-base"
          >
            {messages[status]}
          </Link>
          {status === "open" && <Counter minutes={minutes} />}
        </div>
        {contestSite && (
          <a
            href={contestSite}
            className={buttonVariants({
              className: cn(
                "min-h-11 shrink-0 px-4 text-base",
                status !== "closed" && "hidden sm:inline-flex",
              ),
            })}
          >
            {results ? "Дүнгээ харах" : "Сорилгод нэвтрэх"}
          </a>
        )}
      </Container>
    </aside>
  );
}

/**
 * «1 өдөр 5 цаг 12 минут үлдлээ», without the parts that have run out. Until
 * the browser knows the time, it holds its full place unseen, so nothing on
 * the page moves.
 */
function Counter({ minutes }: { minutes?: number }) {
  const unknown = minutes === undefined;
  const { days, hours, minutes: rest } = splitMinutes(minutes ?? 0);
  const parts = [
    { value: days, unit: "өдөр", shown: unknown || days > 0 },
    { value: hours, unit: "цаг", shown: unknown || days + hours > 0 },
    { value: rest, unit: "минут", shown: true },
  ].filter((part) => part.shown);

  return (
    <p
      role="timer"
      className={cn(
        "font-display text-[0.9375rem] leading-7",
        unknown && "invisible",
      )}
    >
      {parts.map(({ value, unit }) => (
        <Fragment key={unit}>
          <span className="mr-1 whitespace-nowrap last-of-type:mr-0">
            <span className="inline-block min-w-7 rounded-md bg-paper px-1.5 text-center leading-6 font-bold text-sky tabular-nums">
              {value}
            </span>{" "}
            {unit}
          </span>{" "}
        </Fragment>
      ))}
      үлдлээ
    </p>
  );
}
