import type { Route } from "next";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Benefits } from "@/components/home/benefits";
import { CategoryCards } from "@/components/home/category-cards";
import { HeroScene } from "@/components/home/hero-scene";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GradeChip } from "@/components/ui/grade-chip";
import { illustrations } from "@/components/ui/illustrated";
import {
  registration,
  registrationStatus,
  schedule,
} from "@/config/registration";
import { siteConfig } from "@/config/site";
import { ageGroups } from "@/content/groups";
import { getTask, homeTaskPicks } from "@/content/tasks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Container className="mt-16 lg:mt-20">
        <SectionHeading
          title="Ангилал"
          more={{ href: "/contest", label: "Ангилалтай танилцах" }}
        >
          Өөрийн ангийг сонгоорой. Сорилгын заавартай танилцаж, жишээ бодлого
          бодоорой.
        </SectionHeading>
        <div className="mt-6">
          <CategoryCards />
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
          {/* WP2.1 §3, in the final wording (as on /about), so parents see
              it is not a programming contest. */}
          <p className="mt-3 max-w-[58ch]">
            Бебрас нь сурагчдын логик болон тооцоолох сэтгэлгээг хөгжүүлэх
            зорилготой компьютерын ухааны олон улсын сорилго юм. Сурагчид
            сонирхолтой бодлого бодох замаар асуудлыг задлан шинжлэх, зүй
            тогтлыг таних, мэдээллийг боловсруулах, шийдвэр гаргах чадвараа
            хөгжүүлнэ. Бебрасын сорилгод оролцоход программчлалын мэдлэг
            шаардахгүй.
          </p>
          <p className="mt-3 max-w-[58ch]">
            Бебрасын сорилгыг анх 2004 онд Литва Улсад зохион байгуулж, 146
            сургуулийн 3,470 сурагч оролцож байжээ. Улмаар дэлхийн олон оронд
            түгэн дэлгэрч, 2014 онд 36 улсын 928 мянга орчим сурагч, 2024 онд 74
            улсын 3.98 сая гаруй сурагч оролцсон бол 2025 онд 78 улсын 4.28 сая
            гаруй сурагчийг хамарсан олон улсын сорилго болон өргөжжээ.
          </p>
          <p className="mt-3 max-w-[58ch]">
            Монгол Улс 2026 оноос Бебрасын олон улсын сорилгод нэгдэж, монгол
            сурагчид дэлхийн үе тэнгийнхэнтэйгээ хамтран сэтгэн бодох чадвараа
            хөгжүүлэх боломжтой болж байна.
          </p>
          <MoreLink href="/about">Бебрасын тухай дэлгэрэнгүй</MoreLink>
        </div>
      </Container>

      <Benefits />

      <Container className="mt-20 lg:mt-24">
        <SectionHeading
          title="Жишээ бодлого"
          more={{ href: "/tasks", label: "Бүх жишээ бодлого" }}
        >
          Өөрийн ангийн жишээ бодлогуудыг бодоорой.
        </SectionHeading>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-8 lg:grid-cols-6">
          {ageGroups.map((group) => {
            const task = getTask(homeTaskPicks[group.id]);
            if (!task) return null;
            return (
              <li key={group.id}>
                <Link
                  href={`/tasks/${task.slug}` as Route}
                  className="group flex items-center gap-4 sm:block"
                >
                  <span className="grid size-20 shrink-0 place-items-center rounded-xl bg-mist p-3 transition-colors group-hover:bg-sky-soft sm:aspect-square sm:size-auto sm:p-4">
                    <Image
                      src={task.icon.src}
                      alt=""
                      width={task.icon.width}
                      height={task.icon.height}
                      className="max-h-full w-auto object-contain mix-blend-multiply"
                    />
                  </span>
                  <span className="block min-w-0">
                    <GradeChip group={group} className="sm:mt-3" />
                    <span className="mt-1 block font-display text-[1.0625rem] leading-snug font-semibold group-hover:text-sky group-hover:underline group-hover:underline-offset-4">
                      {task.title}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>

      <Container className="mt-20 grid gap-10 md:grid-cols-2 md:gap-16 lg:mt-24">
        <div className="border-t-2 border-ink pt-5">
          <h2 className="text-[1.5rem] font-semibold">Сорилгын хуваарь</h2>
          <p className="mt-2 max-w-[46ch]">{schedule.sentence}</p>
          <MoreLink href="/register">Бүртгэл</MoreLink>
        </div>
        <div className="border-t-2 border-ink pt-5">
          <h2 className="text-[1.5rem] font-semibold">
            Эцэг эх, асран хамгаалагчдад
          </h2>
          <p className="mt-2 max-w-[46ch]">
            Оролцоо, бүртгэл, үнэлгээний мэдээлэлтэй танилцаарай.
          </p>
          <MoreLink href="/faq">Түгээмэл асуулт</MoreLink>
        </div>
      </Container>
    </>
  );
}

/** Who the contest is for, what it takes and when it is. */
const chips = [
  "1–12 дугаар анги",
  "Программчлалын мэдлэг шаардахгүй",
  `Сорилго: ${schedule.contestShort}`,
];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-sky-pale">
      <Container className="relative z-10 grid gap-6 pt-8 pb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center md:gap-8 md:pt-9 md:pb-16">
        <div>
          {/* Slogan and layout from the brand system (BR03, WP2.1). */}
          <h1 className="max-w-[16ch] text-[clamp(2.25rem,5vw,2.5rem)] leading-tight font-bold tracking-tight">
            {siteConfig.slogan}
          </h1>
          <p className="mt-4 max-w-[22ch] font-display text-[clamp(1.375rem,2.6vw,1.875rem)] leading-snug font-medium text-sky">
            {siteConfig.tagline}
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
          <p className="mt-5 max-w-[44ch] text-lg text-ink-soft">
            Сурагчид сонирхолтой бодлого бодож, логик болон тооцоолох
            сэтгэлгээгээ хөгжүүлнэ.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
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
 * The orange button: straight to the contest system when its link is set, to
 * the registration form while registration is open, otherwise to Бүртгэл.
 * Cached for a minute, so it changes over on its own at the opening and
 * closing times.
 */
async function MainAction() {
  "use cache";
  cacheLife("minutes");
  const status = registrationStatus();
  const accent = buttonVariants({ variant: "accent" });

  if (status === "contest" && registration.contestUrl) {
    return (
      <a href={registration.contestUrl} className={accent}>
        Сорилгод нэвтрэх
      </a>
    );
  }
  if (status === "open" && registration.url) {
    return (
      <a href={registration.url} className={accent}>
        Бүртгүүлэх
      </a>
    );
  }
  return (
    <Link href="/register" className={accent}>
      Бүртгүүлэх
    </Link>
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
