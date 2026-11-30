import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CountryList } from "@/components/about/country-list";
import { SectionPage } from "@/components/section/section-page";
import { Disclosure } from "@/components/ui/disclosure";
import { contact } from "@/config/contact";
import { fullMembers, provisionalMembers } from "@/content/countries";
import { formatNumber } from "@/content/history";

export const metadata: Metadata = {
  title: "Оролцогч орнууд",
  description:
    "Бебрас сорилгыг зохион байгуулдаг орнууд: жинхэнэ болон түр гишүүд, оролцогчдын тоо.",
};

const legend = [
  { label: "Жинхэнэ гишүүн", color: "#161d84" },
  { label: "Түр гишүүн (Монгол Улс энд)", color: "#1394f2" },
  { label: "Түдгэлзүүлсэн", color: "#9fa4a6" },
  { label: "Гишүүн биш", color: "#eeeeee" },
];

export default function CountriesPage() {
  const top = [...fullMembers, ...provisionalMembers]
    .filter((c) => c.participants)
    .sort((a, b) => (b.participants ?? 0) - (a.participants ?? 0))
    .slice(0, 5);

  return (
    <SectionPage
      section="about"
      current="/about/countries"
      title="Оролцогч орнууд"
      lead="2025–2026 оны сорилгод дэлхийн 78 орны 4,2 сая гаруй сурагч оролцжээ."
    >
      <figure className="max-w-[52rem]">
        <div className="rounded-2xl border border-line bg-paper p-3 sm:p-5">
          <Image
            src="/about/bebras-map-2026.png"
            alt="Дэлхийн газрын зураг: Бебрасын жинхэнэ гишүүн орнууд бараан цэнхэр, түр гишүүд цайвар цэнхэр өнгөтэй. Монгол Улс цайвар цэнхэр."
            width={1000}
            height={503}
            sizes="(min-width: 1024px) 800px, 92vw"
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-base">
          {legend.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-2">
              <span
                aria-hidden
                className="size-4 rounded border border-ink/20"
                style={{ background: item.color }}
              />
              {item.label}
            </span>
          ))}
          <span className="w-full text-sm text-ink-soft">
            Газрын зураг: bebras.org, 2026 оны 5-р сар.
          </span>
        </figcaption>
      </figure>

      <div className="prose-mn mt-12">
        <h2>Монгол Улс</h2>
        <p>
          Монгол Улс Бебрас олон улсын нийгэмлэгийн <strong>түр гишүүн</strong>.
          Түр гишүүн орон олон улсын бодлогын санд хандаж, жил бүрийн бодлогын
          уулзалтад оролцон, улсдаа Бебрас сорилгыг эхлүүлдэг. Хоёроос дөрвөн
          жилийн дараа жинхэнэ гишүүнээр элсэх хүсэлт гаргаж болно.{" "}
          <Link href="/about/community">Энэ тухай дэлгэрэнгүй</Link>
        </p>
        <p>
          Монголын үндэсний зохион байгуулагч нь {contact.organizerMn}.{" "}
          <Link href="/contact">Холбоо барих</Link>
        </p>

        <h2>Хамгийн олон оролцогчтой орнууд</h2>
        <ol>
          {top.map((c) => (
            <li key={c.en}>
              {c.name}: {formatNumber(c.participants ?? 0)} сурагч
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 max-w-[52rem] space-y-4">
        <Disclosure summary={`Жинхэнэ гишүүн ${fullMembers.length} орон`}>
          <CountryList countries={fullMembers} />
        </Disclosure>
        <Disclosure summary={`Түр гишүүн ${provisionalMembers.length} орон`}>
          <CountryList countries={provisionalMembers} highlight="Mongolia" />
        </Disclosure>
      </div>

      <p className="mt-8 max-w-[44rem] text-base text-ink-soft">
        Холбоос бүхий нэр дээр дарж тухайн орны Бебрас сайт руу орно.
        Оролцогчдын тоо 2025–2026 оных. Олон улсын Бебрас нийгэмлэг 2022 оноос
        ОХУ, Беларусь улсын гишүүнчлэлийг түдгэлзүүлсэн. Эх сурвалж:{" "}
        <a
          href="https://www.bebras.org/countries"
          className="text-sky underline underline-offset-4"
        >
          bebras.org/countries
        </a>
        .
      </p>
    </SectionPage>
  );
}
