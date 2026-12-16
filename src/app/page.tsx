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
  registrationStatus,
  schedule,
} from "@/config/registration";
import { siteConfig } from "@/config/site";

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
          <p className="flex flex-wrap gap-x-6">
            <MoreLink href="/contest">Ангилалтай танилцах</MoreLink>
            <MoreLink href="/tasks">Бүх жишээ бодлого</MoreLink>
          </p>
        </div>
        <div className="mt-5">
          <GradePicker labelledBy="grades" />
        </div>
      </Container>

      <Container className="mt-20 grid gap-x-12 gap-y-3 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2 className="text-[1.875rem] font-semibold">Бебрас гэж юу вэ?</h2>
        <div>
          {/* WP2.1 §3, in the final wording (as on /about), so parents see
              it is not a programming contest. */}
          <p className="max-w-[62ch]">
            Бебрас нь сурагчдын логик болон тооцоолох сэтгэлгээг хөгжүүлэх
            зорилготой компьютерын ухааны олон улсын сорилго юм. Сурагчид
            сонирхолтой бодлого бодох замаар асуудлыг задлан шинжлэх, зүй
            тогтлыг таних, мэдээллийг боловсруулах, шийдвэр гаргах чадвараа
            хөгжүүлнэ. Бебрасын сорилгод оролцоход программчлалын мэдлэг
            шаардахгүй.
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
        <div className="border-t-2 border-ink pt-5">
          <h2 className="text-[1.5rem] font-semibold">Сорилгын хуваарь</h2>
          <p className="mt-2 max-w-[46ch]">{schedule.sentence}</p>
          <MoreLink href="/register" className="mt-3">
            Бүртгэл
          </MoreLink>
        </div>
        <div className="border-t-2 border-ink pt-5">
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
  const link = directLink(registrationStatus());
  const accent = buttonVariants({ variant: "accent" });

  return link ? (
    <a href={link.href} className={accent}>
      {link.label}
    </a>
  ) : (
    <Link href="/register" className={accent}>
      Бүртгүүлэх
    </Link>
  );
}
