import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { Disclosure } from "@/components/ui/disclosure";

export const metadata: Metadata = {
  title: "Дүгнэх аргачлал",
  description:
    "Бебрас сорилгод оноог хэрхэн тооцдог вэ: зөв, буруу, хариулаагүй бодлогын оноо.",
};

const systems = [
  {
    title: "Нэгдүгээр арга",
    rows: [
      ["Хөнгөн", "3", "−0,75"],
      ["Дунд", "4", "−1"],
      ["Хүнд", "5", "−1,25"],
    ],
    wrong: "Буруу хариулт бүрт бодлогын онооны дөрөвний нэг хасагдана.",
  },
  {
    title: "Хоёрдугаар арга",
    rows: [
      ["Хөнгөн", "6", "−2"],
      ["Дунд", "9", "−3"],
      ["Хүнд", "12", "−4"],
    ],
    wrong: "Буруу хариулт бүрт бодлогын онооны гуравны нэг хасагдана.",
  },
];

export default function ScoringPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/scoring"
      title="Дүгнэх аргачлал"
      lead="Хэцүү бодлого илүү оноотой. Буруу хариулбал оноо хасагдаж болно, хариулаагүй бол оноо өөрчлөгдөхгүй."
    >
      <p className="max-w-[60ch]">
        Хариултыг компьютер шалгадаг. Бебрас нийгэмлэг оноо тооцох хоёр аргыг
        санал болгодог. Аль алинд нь хариулаагүй бодлого 0 оноотой.
      </p>

      <div className="mt-8 grid max-w-[48rem] gap-6 md:grid-cols-2">
        {systems.map((s) => (
          <section key={s.title} className="rounded-2xl border border-line p-5">
            <h2 className="text-xl font-semibold">{s.title}</h2>
            <table className="mt-3 w-full text-base">
              <thead>
                <tr className="border-b border-line text-left text-ink-soft">
                  <th
                    scope="col"
                    className="py-2 pr-3 font-display font-semibold"
                  >
                    Бодлого
                  </th>
                  <th
                    scope="col"
                    className="py-2 pr-3 font-display font-semibold"
                  >
                    Зөв
                  </th>
                  <th scope="col" className="py-2 font-display font-semibold">
                    Буруу
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {s.rows.map(([level, right, wrong]) => (
                  <tr key={level}>
                    <th scope="row" className="py-2 pr-3 text-left font-normal">
                      {level}
                    </th>
                    <td className="py-2 pr-3 font-display font-semibold">
                      +{right}
                    </td>
                    <td className="py-2 font-display font-semibold text-ink-soft">
                      {wrong}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-base text-ink-soft">{s.wrong}</p>
          </section>
        ))}
      </div>

      <div className="prose-mn mt-12">
        <h2>Таавал ашигтай юу?</h2>
        <p>
          Дөрвөн хариултаас санамсаргүй таавал дөрвөн удаагийн нэгд л таарна.
          Хоёрдугаар аргаар бол ингэж таахад дунджаар оноо нэмэгдэхгүй ч,
          хасагдахгүй ч. Өөрөөр хэлбэл оноо авахын тулд таах биш, бодох
          хэрэгтэй.
        </p>

        <h2>Хасах оноо гарахгүй</h2>
        <p>
          2004 оны анхны сорилгод хасах оноо гаргахгүйн тулд сурагч бүр бодлогын
          тоотой тэнцүү гарааны оноотой эхэлсэн: 18 бодлоготой сорилгод 18 оноо.
        </p>
      </div>

      <Disclosure
        summary="Жишээгээр тооцоолж үзье"
        className="mt-6 max-w-[44rem]"
      >
        <div className="prose-mn">
          <p>
            Сараа нэгдүгээр аргаар дүгнэдэг сорилгод 4 хөнгөн, 3 дунд, 1 хүнд
            бодлогыг зөв, 1 хөнгөн бодлогыг буруу хариулж, үлдсэнийг нь хоосон
            орхижээ.
          </p>
          <ul>
            <li>Зөв: 4 × 3 + 3 × 4 + 1 × 5 = 29 оноо</li>
            <li>Буруу: −0,75 оноо</li>
            <li>Хоосон: 0 оноо</li>
          </ul>
          <p>
            <strong>Нийт: 29 − 0,75 = 28,25 оноо.</strong> Гарааны оноотой
            сорилго бол түүнийг нэмнэ.
          </p>
        </div>
      </Disclosure>

      <p className="mt-10 max-w-[44rem] text-base text-ink-soft">
        Монголын сорилгод аль аргыг хэрэглэхийг үндэсний зохион байгуулагч
        зарлана.
      </p>
    </SectionPage>
  );
}
