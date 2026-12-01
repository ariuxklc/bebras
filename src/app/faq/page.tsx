import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { Disclosure } from "@/components/ui/disclosure";
import { registration } from "@/config/registration";

export const metadata: Metadata = {
  title: "Асуулт хариулт",
  description:
    "Бебрас сорилгын талаар эцэг эх, багш, сурагчдын асуудаг асуултууд: хэн, хэзээ, хаана, хэрхэн оролцох.",
};

/**
 * A question without an answer stays hidden until the organising committee
 * writes one.
 */
const faqs: { q: string; a?: ReactNode }[] = [
  {
    q: "Бебрас гэж юу вэ?",
    a: (
      <p>
        Сургуулийн сурагчдад информатик, тооцоолох сэтгэлгээг сонирхолтой богино
        бодлогоор таниулдаг олон улсын сорилго. 2004 онд Литвад эхэлсэн бөгөөд
        одоо жил бүр 78 орны 4 сая гаруй сурагч оролцдог.{" "}
        <Link href="/about">Дэлгэрэнгүй</Link>
      </p>
    ),
  },
  {
    q: "Хэн оролцож болох вэ?",
    a: (
      <p>
        1-р ангиас 12-р анги хүртэлх бүх сурагч. Сурагчдыг насаар нь зургаан
        ангилалд хувааж, ангилал бүрт тохирсон бодлого өгдөг.{" "}
        <Link href="/contest">Ангиллуудыг үзэх</Link>
      </p>
    ),
  },
  {
    q: "Програмчлал мэдэх хэрэгтэй юу?",
    a: (
      <p>
        Үгүй. Бебрас бодлогыг урьдчилсан мэдлэггүйгээр, логикоор сэтгэж бодно.
        Бодлого бүр компьютерийн ухааны нэг санааг энгийн түүхээр таниулдаг.
      </p>
    ),
  },
  {
    q: "Сорилго хэзээ болдог вэ?",
    a: registration.contest && (
      <p>
        Монголын Бебрас сорилго {registration.contest}-нд болно.
        {registration.opens && registration.closes && (
          <>
            {" "}
            Бүртгэл {registration.opens}-нд нээгдэж, {registration.closes}-нд
            хаагдана.
          </>
        )}{" "}
        <Link href="/register">Бүртгэл</Link>
      </p>
    ),
  },
  { q: "Хаана, юугаар бодох вэ?" },
  {
    q: "Хэдэн бодлого, хэр удаан үргэлжлэх вэ?",
    a: (
      <p>
        18 бодлогыг 40–55 минутад бодно. Монголын сорилгын нарийн дүрмийг
        үндэсний зохион байгуулагч зарлана.
      </p>
    ),
  },
  {
    q: "Буруу хариулбал оноо хасагдах уу?",
    a: (
      <p>
        Тийм, буруу хариулт бүрт тухайн бодлогын онооны гуравны нэг хасагдана.
        Хариулаагүй тохиолдолд 0 оноо авна.{" "}
        <Link href="/contest/scoring">Дүгнэх аргачлал</Link>
      </p>
    ),
  },
  {
    q: "Ямар шагнал авах вэ?",
    a: (
      <p>
        Орон бүр оролцсоны, амжилтын, онцгой амжилтын гэх мэт сертификат
        олгодог. Бебрас оролцоог хамгийн чухалд тооцдог.{" "}
        <Link href="/contest/awards">Шагнал</Link>
      </p>
    ),
  },
  {
    q: "Хэрхэн бэлтгэх вэ?",
    a: (
      <p>
        Энэ сайтын <Link href="/tasks">жишээ бодлогуудыг</Link> бодож үзээрэй.
      </p>
    ),
  },
  {
    q: "Монгол Улс Бебраст оролцдог уу?",
    a: (
      <p>
        Тийм. Монгол Улс 2026 оноос эхлэн Бебрас сорилгод оролцох эрхтэй боллоо.
      </p>
    ),
  },
  {
    q: "Хэрхэн бүртгүүлэх вэ?",
    a: (
      <p>
        <Link href="/register">Бүртгэл</Link> хуудаснаас үзээрэй.
      </p>
    ),
  },
];

export default function FaqPage() {
  return (
    <>
      <PageBand
        title="Асуулт хариулт"
        lead="Эцэг эх, багш, сурагчдын хамгийн их асуудаг асуултууд. Асуулт дээр дарж хариултыг нээнэ үү."
      />
      <Container className="pt-10">
        <div className="max-w-[48rem] space-y-3">
          {faqs
            .filter((item) => item.a)
            .map((item) => (
              <Disclosure key={item.q} summary={item.q}>
                <div className="prose-mn">{item.a}</div>
              </Disclosure>
            ))}
        </div>
        <p className="mt-10 max-w-[48rem] text-ink-soft">
          Хариултаа олсонгүй юу?{" "}
          <Link
            href="/contact"
            className="text-sky underline underline-offset-4"
          >
            Холбоо барих
          </Link>{" "}
          хуудсаар бидэнд хандаарай.
        </p>
      </Container>
    </>
  );
}
