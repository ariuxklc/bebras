"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { Fragment, useSyncExternalStore } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  minutesLeft,
  registration,
  registrationStatus,
  type RegistrationStatus,
  schedule,
  splitMinutes,
} from "@/config/registration";
import { cn } from "@/lib/utils";

/** What the strip says at each stage of the schedule. */
const messages: Record<RegistrationStatus, string> = {
  before: `Бүртгэл ${schedule.opens}-нд эхэлнэ`,
  open: `Бүртгэл ${schedule.closing}`,
  closed: `Сорилго ${schedule.contestShort}-нд болно`,
  contest: "Сорилго болж байна",
  after: "Сорилгын дүн удахгүй гарна",
};

/**
 * Check the time every ten seconds, so the last minute before closing is right,
 * and when the tab comes back into view. Nothing renders unless it changed.
 */
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 10_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

/**
 * The strip above the menu: what is next in the schedule, with the time left
 * while registration is open. It follows the date in the visitor's browser, so
 * it changes over on its own at every stage.
 */
export function DeadlineBanner({ built }: { built: RegistrationStatus }) {
  const status = useSyncExternalStore(
    subscribe,
    () => registrationStatus(),
    () => built,
  );
  // Undefined in the server's HTML, which cannot know when it will be read.
  const minutes = useSyncExternalStore(
    subscribe,
    () => minutesLeft(),
    () => undefined,
  );
  const [section, page] = useSelectedLayoutSegments();

  // One example task fills a laptop screen, so it goes without the strip.
  if (section === "tasks" && page && page !== "about") return null;

  return (
    <aside className="bg-gold text-ink">
      <Container className="flex min-h-13 items-center justify-between gap-4 py-2 lg:py-1">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <Link
            href="/register"
            className="font-display text-[0.9375rem] font-bold hover:underline hover:underline-offset-4 sm:text-base"
          >
            {messages[status]}
          </Link>
          {status === "open" && <Counter minutes={minutes} />}
        </div>
        <Action status={status} />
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

/** Straight to the registration form, or to the contest on its days. */
function Action({ status }: { status: RegistrationStatus }) {
  const action =
    status === "open"
      ? { href: registration.url, label: "Бүртгүүлэх" }
      : status === "contest"
        ? { href: registration.contestUrl, label: "Сорилгод нэвтрэх" }
        : undefined;
  if (!action?.href) return null;
  return (
    <a
      href={action.href}
      className={buttonVariants({
        className: "hidden min-h-11 shrink-0 px-4 text-base sm:inline-flex",
      })}
    >
      {action.label}
    </a>
  );
}
