import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { Illustrated, illustrations } from "@/components/ui/illustrated";

export const metadata: Metadata = {
  title: "Шагнал",
  description:
    "Бебрас оролцоог чухалчилдаг ч шилдэг сурагчдыг бас сертификатаар үнэлдэг.",
};

const certificates = [
  { name: "Оролцсоны сертификат", text: "оролцсон сурагчид" },
  { name: "Амжилтын сертификат", text: "өндөр оноо авсан сурагчид" },
  {
    name: "Онцгой амжилтын сертификат",
    text: "хамгийн өндөр оноо авсан сурагчид",
  },
];

export default function AwardsPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/awards"
      title="Шагнал"
      lead="Бебрас оролцоог хамгийн чухалд тооцдог ч шилдэг сурагчдыг бас үнэлдэг."
    >
      <Illustrated image={illustrations.awards}>
        <h2>Сертификат</h2>
        <p>Орон бүр ангилал тус бүрт өөр өөр сертификат олгодог. Жишээ нь:</p>
        <ul>
          {certificates.map((c) => (
            <li key={c.name}>
              <strong>{c.name}:</strong> {c.text}.
            </li>
          ))}
        </ul>
      </Illustrated>

      <div className="prose-mn mt-12">
        <h2>Сорилоос гадна</h2>
        <p>
          Зарим орон шилдэг оролцогчдоо шагнал гардуулах арга хэмжээ, сорилгын
          хоёр дахь шат, зуны сургалт зохион байгуулдаг.
        </p>
        <p>
          2004 оны анхны сорилгод бүх оролцогч, зохион байгуулагч талархлын
          бичиг авч, ангилал бүрийн ялагчид диплом, ивээн тэтгэгчдийн бэлэг авч
          байжээ.
        </p>
        <p className="text-base text-ink-soft">
          Монголд ямар шагнал олгохыг үндэсний зохион байгуулагч зарлана.
        </p>
      </div>
    </SectionPage>
  );
}
