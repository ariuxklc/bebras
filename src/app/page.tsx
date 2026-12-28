import { cacheLife } from "next/cache";
import Link from "next/link";

import { Benefits } from "@/components/home/benefits";
import { GradePicker } from "@/components/home/grade-picker";
import { HeroScene } from "@/components/home/hero-scene";
import { StatsStrip } from "@/components/home/stats-strip";
import { Teachers } from "@/components/home/teachers";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MoreLink } from "@/components/ui/more-link";
import {
  directLink,
  registration,
  registrationStatus,
  schedule,
} from "@/config/registration";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />

      <Container className="mt-16 lg:mt-20">
        <h2 id="grades" className="text-[1.875rem] font-semibold">
          Ангилал, жишээ бодлого
        </h2>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8">
          <p className="max-w-[52ch] text-ink-soft">
            Өөрийн ангийг сонгоорой. Сорилгын заавартай танилцаж, жишээ бодлого
            бодоорой.
          </p>
          <MoreLink href="/tasks">Бүх жишээ бодлого</MoreLink>
        </div>
        <div className="mt-5">
          <GradePicker labelledBy="grades" />
        </div>
      </Container>

      <Container className="mt-20 grid gap-x-12 gap-y-3 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2 className="text-[1.875rem] font-semibold">Бебрас гэж юу вэ?</h2>
        <div>
          {/* WP2.1 §3 in short, in the final wording; /about has it all. */}
          <p className="max-w-[62ch]">
            Бебрас нь сурагчдын логик болон тооцоолох сэтгэлгээг хөгжүүлэх
            зорилготой компьютерын ухааны олон улсын сорилго юм.
          </p>
          <p className="mt-3 max-w-[62ch]">
            Монгол Улс 2026 оноос Бебрасын олон улсын сорилгод нэгдэж, монгол
            сурагчид дэлхийн үе тэнгийнхэнтэйгээ хамтран сэтгэн бодох чадвараа
            хөгжүүлэх боломжтой болж байна.
          </p>
          <MoreLink href="/about" className="mt-3">
            Бебрасын тухай дэлгэрэнгүй
          </MoreLink>
        </div>
      </Container>

      <Benefits />
      <Teachers />

      <Container className="mt-20 grid gap-10 md:grid-cols-2 md:gap-16 lg:mt-24">
        <div className="border-t border-line pt-5">
          <h2 className="text-[1.5rem] font-semibold">Сорилгын хуваарь</h2>
          <p className="mt-2 max-w-[46ch]">{schedule.sentence}</p>
          <MoreLink href="/register" className="mt-3">
            Бүртгэл
          </MoreLink>
        </div>
        <div className="border-t border-line pt-5">
          <h2 className="text-[1.5rem] font-semibold">
            Эцэг эх, асран хамгаалагчдад
          </h2>
          <p className="mt-2 max-w-[46ch]">
            Оролцоо, бүртгэл, үнэлгээний мэдээлэлтэй танилцаарай.
          </p>
          <MoreLink href="/faq" className="mt-3">
            Түгээмэл асуулт
          </MoreLink>
        </div>
      </Container>
    </>
  );
}

/** Who the contest is for, what it takes and when it is. */
const chips = [
  "2–12 дугаар анги",
  "Программчлалын мэдлэг шаардахгүй",
  `Сорилго: ${schedule.contestWhen}`,
  "Цахимаар",
];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-sky-pale">
      <Container className="relative z-10 grid gap-6 pt-8 pb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center md:gap-8 md:pt-9 md:pb-16">
        <div>
          {/* What the site is about comes first, then the brand slogan
              (BR03, WP2.1). The sizes keep the headline on two lines. */}
          <h1 className="text-[clamp(1.5rem,7.8vw,2.5rem)] leading-tight font-bold tracking-tight text-balance md:text-[clamp(1.75rem,3.9vw,2.5rem)]">
            {siteConfig.tagline}
          </h1>
          <p className="mt-3 font-display text-[clamp(1.25rem,2.4vw,1.625rem)] leading-snug font-medium text-sky">
            {siteConfig.slogan}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full bg-paper px-3 py-1 font-display text-[0.9375rem] font-medium text-sky sm:px-3.5 sm:text-base"
              >
                {chip}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <MainAction />
            <Link href="/tasks" className={buttonVariants()}>
              Жишээ бодлого
            </Link>
          </div>
        </div>
        <HeroScene />
      </Container>

      {/* Rolling steppe: the hero melts into the page below the dam. */}
      <svg
        aria-hidden
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-10 w-full sm:h-14"
      >
        <path
          d="M0 52 C 180 18, 360 14, 560 40 S 960 86, 1180 52 S 1380 20, 1440 30 L1440 90 L0 90 Z"
          fill="var(--color-paper)"
        />
      </svg>
    </section>
  );
}

/**
 * The orange button. While registration or the contest is open, and once the
 * results are out, it goes straight there. Between the two it gives the contest days, and afterwards the
 * day of the results. Both lead to the contest site too, where students sign in
 * with the code they got at registration; while that link is missing they lead
 * to the instructions and to what each student receives. Cached for a minute,
 * so it changes over on its own.
 */
async function MainAction() {
  "use cache";
  cacheLife("minutes");
  const status = registrationStatus();
  const link = directLink(status);
  const accent = buttonVariants({ variant: "accent" });

  // On phones the bar at the bottom of the screen has this one.
  if (link)
    return (
      <a href={link.href} className={cn(accent, "hidden sm:inline-flex")}>
        {link.label}
      </a>
    );
  if ((status === "closed" || status === "after") && registration.contestUrl)
    return (
      <a
        href={registration.contestUrl}
        // A whole sentence after the contest: it fits a phone on one line.
        className={cn(
          accent,
          "text-center leading-snug text-balance max-sm:px-4 max-sm:text-[0.9375rem]",
        )}
      >
        {status === "after"
          ? schedule.results
          : `Сорилго ${schedule.contestNumbers}`}
      </a>
    );
  if (status === "closed" || status === "contest")
    return (
      <Link href="/contest/instructions" className={accent}>
        Сорилго {schedule.contestNumbers}
      </Link>
    );
  if (status === "after")
    return (
      <Link href="/contest/awards" className={accent}>
        {schedule.results}
      </Link>
    );
  return (
    <Link href="/register" className={accent}>
      Бүртгүүлэх
    </Link>
  );
}
