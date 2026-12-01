import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { Disclosure } from "@/components/ui/disclosure";

export const metadata: Metadata = {
  title: "Дүгнэх аргачлал",
  description:
    "Бебрас сорилгод оноог хэрхэн тооцдог вэ: зөв, буруу, хариулаагүй бодлогын оноо.",
};

/** Points per task: the second of the two systems Bebras recommends. */
const points = [
  ["Хөнгөн", "6", "−2"],
  ["Дунд", "9", "−3"],
  ["Хүнд", "12", "−4"],
];

export default function ScoringPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/scoring"
      title="Дүгнэх аргачлал"
      lead="Хэцүү бодлого илүү оноотой. Буруу хариулбал оноо хасагдана, хариулаагүй бодлого 0 оноотой."
    >
      <p className="max-w-[60ch]">
        Хариултыг компьютер шалгадаг. Хариулаагүй бодлого 0 оноотой.
      </p>

      <section className="mt-8 max-w-[24rem] rounded-2xl border border-line p-5">
        <h2 className="text-xl font-semibold">Онооны хүснэгт</h2>
        <table className="mt-3 w-full text-base">
          <thead>
            <tr className="border-b border-line text-left text-ink-soft">
              <th scope="col" className="py-2 pr-3 font-display font-semibold">
                Бодлого
              </th>
              <th scope="col" className="py-2 pr-3 font-display font-semibold">
                Зөв
              </th>
              <th scope="col" className="py-2 font-display font-semibold">
                Буруу
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {points.map(([level, right, wrong]) => (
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
        <p className="mt-3 text-base text-ink-soft">
          Буруу хариулт бүрт бодлогын онооны гуравны нэг хасагдана.
        </p>
      </section>

      <div className="prose-mn mt-12">
        <h2>Таавал ашигтай юу?</h2>
        <p>
          Дөрвөн хариултаас санамсаргүй таавал дөрвөн удаагийн нэгд л таарна.
          Ингэж таахад дунджаар оноо нэмэгдэхгүй ч, хасагдахгүй ч. Өөрөөр хэлбэл
          оноо авахын тулд таах биш, бодох хэрэгтэй.
        </p>
      </div>

      <Disclosure
        summary="Жишээгээр тооцоолж үзье"
        className="mt-6 max-w-[44rem]"
      >
        <div className="prose-mn">
          <p>
            Сараа 4 хөнгөн, 3 дунд, 1 хүнд бодлогыг зөв, 1 хөнгөн бодлогыг буруу
            хариулж, үлдсэнийг нь хоосон орхижээ.
          </p>
          <ul>
            <li>Зөв: 4 × 6 + 3 × 9 + 1 × 12 = 63 оноо</li>
            <li>Буруу: −2 оноо</li>
            <li>Хоосон: 0 оноо</li>
          </ul>
          <p>
            <strong>Нийт: 63 − 2 = 61 оноо.</strong>
          </p>
        </div>
      </Disclosure>
    </SectionPage>
  );
}
