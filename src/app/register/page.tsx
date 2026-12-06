import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";

import { PageBand } from "@/components/section/page-band";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  registration,
  registrationStatus,
  schedule,
} from "@/config/registration";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Бүртгэл",
  description: `Бебрасын сорилгын бүртгэл. ${schedule.sentence}`,
};

const statusTitle = {
  before: `Бүртгэл ${schedule.opens}-нд эхэлнэ`,
  open: "Бүртгэл нээлттэй",
  closed: "Бүртгэл дууссан",
  contest: "Сорилго болж байна",
  after: "Сорилго дууссан",
};

export default function RegisterPage() {
  return (
    <>
      <PageBand
        title="Бүртгэл"
        lead="Сурагчид сургууль, багшаараа дамжуулан бүртгүүлнэ."
      />
      <Container className="pt-10">
        <section
          aria-labelledby="status"
          className="max-w-[44rem] rounded-2xl bg-gold-soft p-5 sm:p-7"
        >
          <Status />
          <p className="mt-6 max-w-[56ch]">
            Асуулт байвал{" "}
            <Link
              href="/contact"
              className="text-sky underline underline-offset-4"
            >
              зохион байгуулагчтай холбогдоорой
            </Link>
            .
          </p>
        </section>
      </Container>
    </>
  );
}

/**
 * Where today falls in the schedule, then the two dates (R-01, R-02). Cached
 * for an hour, so the page stays static and still turns over on its own when
 * a date passes.
 */
async function Status() {
  "use cache";
  cacheLife("hours");
  const status = registrationStatus();

  return (
    <>
      <h2 id="status" className="text-[1.5rem] font-semibold">
        {statusTitle[status]}
      </h2>
      {status === "contest" && registration.contestUrl && (
        <a
          href={registration.contestUrl}
          className={buttonVariants({ variant: "accent", className: "mt-4" })}
        >
          Сорилгод нэвтрэх
        </a>
      )}
      {status === "open" &&
        (registration.url ? (
          <a
            href={registration.url}
            className={buttonVariants({ variant: "accent", className: "mt-4" })}
          >
            Бүртгүүлэх
          </a>
        ) : (
          // No confirmed link yet (MN-12): say so rather than show a dead button.
          <p className="mt-2 max-w-[56ch]">
            Цахим бүртгэлийн холбоосыг батлагдмагц энд нийтэлнэ.
          </p>
        ))}

      {/* The phase we are in gets the orange edge; the heading says it in words. */}
      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        <DateTile
          label="Бүртгэл"
          days={schedule.registrationDays}
          now={status === "open"}
        />
        <DateTile
          label="Монголын сорилго"
          days={schedule.contestDays}
          now={status === "contest"}
        />
      </ol>
    </>
  );
}

function DateTile({
  label,
  days,
  now,
}: {
  label: string;
  days: string;
  now: boolean;
}) {
  return (
    <li
      className={cn(
        "rounded-xl border-2 bg-paper px-5 py-4",
        now ? "border-beaver" : "border-line",
      )}
    >
      <p className="font-display text-lg font-semibold text-ink">{label}</p>
      <p className="mt-2 font-display text-base text-ink-soft">
        {schedule.month}
      </p>
      <p className="font-display text-[2.5rem] leading-none font-bold text-sky tabular-nums">
        {days}
      </p>
    </li>
  );
}
