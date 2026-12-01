import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { registration } from "@/config/registration";
import { bebrasWeeks } from "@/content/history";

export const metadata: Metadata = {
  title: "Сорилгын бүтэц",
  description:
    "Бебрас сорилго хаана, хэрхэн, хэдэн бодлоготой, хэр удаан явагддаг вэ. Дэлхийн Бебрас долоо хоногийн огноо.",
};

export default function FormatPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/format"
      title="Сорилгын бүтэц"
      lead="Нэг үндсэн сорилго: сургууль дээрээ, компьютер эсвэл таблетаар, 40–55 минут."
    >
      <div className="prose-mn">
        <h2>Хаана, хэрхэн?</h2>
        <p>
          Сорилго сургууль дээр, компьютер эсвэл таблет ашиглан явагдана.
          Сурагчдыг ихэвчлэн багш нь хянадаг бөгөөд багш сорилгыг хичээлдээ
          ашиглаж болно.
        </p>
        <p>
          Бебрас бол шалгаруулалтгүй, нэг үндсэн сорилго: хүссэн сурагч бүр
          оролцоно. Зарим орон шилдэг сурагчдаа тодруулахын тулд нүүр тулсан
          хоёр дахь шат нэмж явуулдаг.
        </p>

        <h2>Хэдэн бодлого, хэдэн минут?</h2>
        <p>
          Бодлогын тоо жил бүр өөр байдаг: ихэвчлэн хүндрэлийн хувьд ялгаатай
          18–24 бодлогыг 40, 45 эсвэл 55 минутад бодно.
        </p>
        <ul>
          <li>
            <strong>Сонгох хариулттай бодлого:</strong> дөрвөн хариултаас нэгийг
            сонгоно.
          </li>
          <li>
            <strong>Интерактив бодлого:</strong> дэлгэц дээр юм зөөж, байрлуулж,
            хариултаа бүтээнэ.
          </li>
        </ul>
        <p>
          Бодлогууд хөнгөн, дунд, хүнд гэсэн гурван түвшинтэй. Бүгдийг дуусгах
          албагүй: өгөгдсөн хугацаанд чадах чинээгээрээ олон бодлого бодно.
        </p>

        <h2>Бодлогыг хаанаас авдаг вэ?</h2>
        <p>
          Орон бүр сорилгынхоо бодлогыг олон улсын бодлогын уулзалтаар баталсан
          сангаас сонгодог. Зарим бодлогыг бүх оронд заавал ашиглах ёстой.
        </p>

        <h2>Хэзээ болдог вэ?</h2>
        <p>
          Жил бүр 11-р сарын хоёр дахь долоо хоногийг «Дэлхийн Бебрас долоо
          хоног» гэж зарласан. Зарим орон үүнийг хоёр долоо хоног болгож
          сунгадаг.
          {registration.contest && (
            <> Монголын сорилго {registration.contest}-нд болно.</>
          )}
        </p>
      </div>

      <ol
        aria-label="Дэлхийн Бебрас долоо хоногууд"
        className="mt-6 max-w-[44rem] divide-y divide-line border-y border-line"
      >
        {bebrasWeeks.map((w) => (
          <li
            key={w.year}
            className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 py-4"
          >
            <p className="font-display text-xl font-semibold">{w.year}</p>
            <div>
              <p className="font-display text-lg font-semibold whitespace-nowrap">
                {w.dates}
              </p>
              <p className="text-base text-ink-soft">
                {w.label} Бебрас долоо хоног.
                {w.extension && (
                  <>
                    {" "}
                    Нэмэлт долоо хоног:{" "}
                    <span className="whitespace-nowrap">{w.extension}</span>.
                  </>
                )}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="prose-mn mt-10">
        <p>
          Олон орон жилийн турш ажилладаг: шагнал гардуулах арга хэмжээ,
          сорилгын хоёр дахь шат, зуны сургалт, багш нарын семинар зохион
          байгуулж, статистик цуглуулж, судалгааны өгүүлэл бичдэг.
        </p>
        <p className="text-base text-ink-soft">
          Монголд сорилго хэзээ, хэрхэн болох, хэдэн бодлоготой байхыг үндэсний
          зохион байгуулагч зарлана. Энд олон улсын ерөнхий дүрмийг
          bebras.org-оос орчуулав.
        </p>
      </div>
    </SectionPage>
  );
}
