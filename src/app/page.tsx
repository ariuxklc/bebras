import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { GradeLadder } from "@/components/home/grade-ladder";
import { HeroScene } from "@/components/home/hero-scene";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GradeChip } from "@/components/ui/grade-chip";
import { illustrations } from "@/components/ui/illustrated";
import { registration } from "@/config/registration";
import { siteConfig } from "@/config/site";
import { ageGroups } from "@/content/groups";
import { nextBebrasWeek } from "@/content/history";
import { getTask, homeTaskPicks, tasks } from "@/content/tasks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Container className="mt-16 lg:mt-20">
        <SectionHeading
          title="Ангилал"
          more={{ href: "/contest", label: "Ангиллын дэлгэрэнгүй" }}
        >
          Ангиа олоод, тухайн ангийн жишээ бодлогыг үзээрэй.
        </SectionHeading>
        <div className="mt-6">
          <GradeLadder />
        </div>
      </Container>

      <Container className="mt-20 grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12 lg:mt-24">
        <Image
          src={illustrations.participation.src}
          alt={illustrations.participation.alt}
          width={illustrations.participation.width}
          height={illustrations.participation.height}
          className="h-auto w-36 md:w-44"
        />
        <div>
          <h2 className="text-[1.875rem] font-semibold">Бебрас гэж юу вэ?</h2>
          <p className="mt-3 max-w-[58ch]">
            Сургуулийн сурагчдад информатик, тооцоолох сэтгэлгээг таниулдаг олон
            улсын сорилго. Бодлого бүр компьютерийн ухааны нэг санааг 3 минутад
            бодохуйц сонирхолтой түүхээр таниулдаг.
          </p>
          <p className="mt-3 max-w-[58ch]">
            2004 онд Литвад эхэлсэн Бебраст өнөөдөр дэлхийн 78 орны 4 сая гаруй
            сурагч оролцдог.
          </p>
          <MoreLink href="/about">Бебрасын тухай дэлгэрэнгүй</MoreLink>
        </div>
      </Container>

      <Container className="mt-20 lg:mt-24">
        <SectionHeading
          title="Жишээ бодлого"
          more={{ href: "/tasks", label: `Бүх ${tasks.length} бодлого` }}
        >
          Анги бүрээс нэг жишээ. Бүгдийг монгол хэлнээ орчуулсан.
        </SectionHeading>
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {ageGroups.map((group) => {
            const task = getTask(homeTaskPicks[group.id]);
            if (!task) return null;
            return (
              <li key={group.id}>
                <Link
                  href={`/tasks/${task.slug}` as Route}
                  className="group block"
                >
                  <span className="grid aspect-square place-items-center rounded-xl bg-mist p-4 transition-colors group-hover:bg-sky-soft">
                    <Image
                      src={task.icon.src}
                      alt=""
                      width={task.icon.width}
                      height={task.icon.height}
                      className="max-h-full w-auto object-contain mix-blend-multiply"
                    />
                  </span>
                  <GradeChip group={group} className="mt-3" />
                  <span className="mt-1 block font-display text-[1.0625rem] leading-snug font-semibold group-hover:text-sky group-hover:underline group-hover:underline-offset-4">
                    {task.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>

      <Container className="mt-20 grid gap-10 md:grid-cols-2 md:gap-16 lg:mt-24">
        <div className="border-t-2 border-ink pt-5">
          <h2 className="text-[1.5rem] font-semibold">Хэзээ болох вэ?</h2>
          {registration.contest ? (
            <p className="mt-2 max-w-[46ch]">
              Монголын Бебрас сорилго{" "}
              <span className="whitespace-nowrap">
                {registration.contest}-нд
              </span>{" "}
              болно.
              {registration.opens && registration.closes && (
                <>
                  {" "}
                  Бүртгэл{" "}
                  <span className="whitespace-nowrap">
                    {registration.opens}-нд
                  </span>{" "}
                  нээгдэж,{" "}
                  <span className="whitespace-nowrap">
                    {registration.closes}-нд
                  </span>{" "}
                  хаагдана.
                </>
              )}
            </p>
          ) : (
            <p className="mt-2 max-w-[46ch]">
              Дэлхийн Бебрас долоо хоног жил бүрийн 11-р сарын хоёр дахь долоо
              хоногт болдог. Дараагийнх нь {nextBebrasWeek.year} оны{" "}
              <span className="whitespace-nowrap">{nextBebrasWeek.dates}</span>.
            </p>
          )}
          <MoreLink href="/contest/format">Сорилгын бүтэц</MoreLink>
        </div>
        <div className="border-t-2 border-ink pt-5">
          <h2 className="text-[1.5rem] font-semibold">Эцэг эхчүүдэд</h2>
          <p className="mt-2 max-w-[46ch]">
            Хэн оролцох, хэрхэн бүртгүүлэх, хэрхэн дүгнэх вэ: түгээмэл
            асуултуудын хариулт нэг дор.
          </p>
          <MoreLink href="/faq">Асуулт хариулт</MoreLink>
        </div>
      </Container>
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-sky-pale">
      <Container className="relative z-10 grid gap-6 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end md:gap-8 md:pt-14">
        <div className="md:self-center md:pb-20">
          <h1 className="text-[clamp(3.5rem,11vw,6.5rem)] leading-[0.95] font-bold tracking-tight">
            {siteConfig.shortName}
          </h1>
          <p className="mt-4 max-w-[22ch] font-display text-[clamp(1.375rem,2.6vw,1.875rem)] leading-snug font-medium">
            {siteConfig.tagline}
          </p>
          <p className="mt-5 max-w-[44ch] text-lg text-ink-soft">
            1–12-р ангийн сурагчид богино, сонирхолтой бодлого бодож
            компьютерийн ухааны санаануудтай танилцана. Програмчлал мэдэх
            шаардлагагүй.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {/* Straight to the contest system once registration is open. */}
            {registration.url ? (
              <a href={registration.url} className={buttonVariants()}>
                Бүртгүүлэх
              </a>
            ) : (
              <Link href="/register" className={buttonVariants()}>
                Бүртгүүлэх
              </Link>
            )}
            <Link
              href="/about"
              className={buttonVariants({ variant: "secondary" })}
            >
              Бебрас гэж юу вэ?
            </Link>
          </div>
        </div>
        <HeroScene />
      </Container>

      {/* Rolling steppe: the hero melts into the page, the beaver stands on it. */}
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

function SectionHeading({
  title,
  children,
  more,
}: {
  title: string;
  children: ReactNode;
  more?: { href: Route; label: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
      <div>
        <h2 className="text-[1.875rem] font-semibold">{title}</h2>
        <p className="mt-2 max-w-[52ch] text-ink-soft">{children}</p>
      </div>
      {more && <MoreLink href={more.href}>{more.label}</MoreLink>}
    </div>
  );
}

function MoreLink({ href, children }: { href: Route; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="mt-3 inline-flex min-h-11 items-center font-display font-medium text-sky underline decoration-2 underline-offset-4 hover:decoration-beaver"
    >
      {children}
    </Link>
  );
}
