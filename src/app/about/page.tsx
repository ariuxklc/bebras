import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SectionPage } from "@/components/section/section-page";
import { Illustrated, illustrations } from "@/components/ui/illustrated";

export const metadata: Metadata = {
  title: "Бебрас гэж юу вэ?",
  description:
    "Бебрас бол сургуулийн бүх насны сурагчдад информатик, тооцооллын сэтгэлгээг таниулдаг олон улсын санаачилга.",
};

const skills = [
  {
    name: "Задлан хуваах",
    text: "том, нарийн асуудлыг жижиг, амар хэсгүүдэд хуваах",
  },
  {
    name: "Алгоритм зохиох",
    text: "асуудлыг алхам алхмаар шийдэх арга, дүрэм гаргах",
  },
  {
    name: "Зүй тогтол таних",
    text: "асуудлын доторх болон асуудлуудын хоорондох ижил төстэй зүйлийг олох",
  },
  {
    name: "Ерөнхийлөх",
    text: "олсон зүй тогтлоо өөр олон тохиолдолд хэрэглэх",
  },
  {
    name: "Хийсвэрлэл",
    text: "чухал мэдээлэлд анхаарч, хэрэггүй нарийн зүйлийг орхих",
  },
];

export default function AboutPage() {
  return (
    <SectionPage
      section="about"
      current="/about"
      title="Бебрас гэж юу вэ?"
      lead="Сургуулийн бүх насны сурагчдад информатик, тооцооллын сэтгэлгээг сонирхолтой бодлогоор таниулдаг олон улсын санаачилга."
    >
      <Illustrated image={illustrations.whatIsBebras}>
        <h2>Сорилго ямар байдаг вэ?</h2>
        <p>
          Бебрас сорилгод сурагчид сургууль дээрээ, багшийнхаа хяналтан дор
          компьютер эсвэл таблетаар оролцдог. Багш нар сорилгыг хичээлдээ ч
          ашиглаж болно.
        </p>
        <p>
          Сорилго нь Бебрас бодлого гэх богино бодлогуудаас бүрдэх бөгөөд
          онлайнаар явагддаг. Бодлогууд нь компьютерийн эрдэмтдийн байнга
          тулгардаг, бодох дуртай асуудлууд дээр үндэслэсэн. Урьдчилсан мэдлэг
          хэрэггүй, логикоор сэтгэхэд л хангалттай. Хүн бүр оролцож чадна.
        </p>
        <p>
          <Link href="/tasks">Жишээ бодлогуудыг үзэх</Link>
        </p>
      </Illustrated>

      <Illustrated
        image={illustrations.computationalThinking}
        className="mt-14"
      >
        <h2>Тооцооллын сэтгэлгээ гэж юу вэ?</h2>
        <p>
          Програм хангамжийн инженерүүд програм, апп бүтээхдээ ашигладаг бодлого
          шийдэх чадвар, арга барилыг тооцооллын сэтгэлгээ гэдэг. Бебрас сорилго
          эдгээр чадварыг хөгжүүлдэг:
        </p>
        <ul>
          {skills.map((s) => (
            <li key={s.name}>
              <strong>{s.name}:</strong> {s.text}.
            </li>
          ))}
        </ul>
        <p>
          Чадвар бүрийн тайлбар, жишээг{" "}
          <Link href="/contest/topics">Сэдвийн агуулга</Link> хуудаснаас
          үзээрэй.
        </p>
      </Illustrated>

      <div className="prose-mn mt-14">
        <h2>Яагаад «минж» гэж?</h2>
        <p>
          «Бебрас» гэдэг нь литва хэлээр «минж» гэсэн үг. Минж хичээнгүй,
          ухаалаг, сэргэлэн амьтан: зорьсондоо хүрэхийн тулд уйгагүй ажиллаж,
          хийж буй ажлаа төгс болгохыг хичээдэг. Тиймээс сорилгыг минжний нэрээр
          нэрлэжээ.
        </p>
        <p>
          Орон бүр өөрийн минжтэй. Манай минж Монгол Улсын төрийн далбааг барьж,
          цээжиндээ эх орныхоо газрын зургийг тээжээ.
        </p>
      </div>
      <Image
        src="/brand/bebras-mongolia.png"
        alt="Монгол Улсын далбаа барьсан Бебрас минж"
        width={333}
        height={300}
        className="mt-6 h-auto w-48"
      />

      <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        <Block title="Хэзээ болдог вэ?">
          Жил бүр 11-р сарын хоёр дахь долоо хоногт: Дэлхийн Бебрас долоо хоног.{" "}
          <Link href="/contest/format">Огноонуудыг үзэх</Link>
        </Block>
        <Block title="Шагнал">
          Оролцоог чухалчилдаг ч шилдэг сурагчдыг бас сертификатаар үнэлдэг.{" "}
          <Link href="/contest/awards">Дэлгэрэнгүй</Link>
        </Block>
        <Block title="Хуучин бодлого">
          Өмнөх жилүүдийн бодлогыг олон орон товхимол болгон гаргадаг.{" "}
          <a href="https://www.bebras.org/documents">bebras.org/documents</a>
        </Block>
      </div>
    </SectionPage>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="prose-mn border-t-2 border-ink pt-4">
      <h3>{title}</h3>
      <p className="text-base">{children}</p>
    </div>
  );
}
