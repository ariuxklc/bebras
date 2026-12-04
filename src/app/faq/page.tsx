import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { Disclosure } from "@/components/ui/disclosure";
import { schedule } from "@/config/registration";

export const metadata: Metadata = {
  title: "Түгээмэл асуулт",
  description:
    "Бебрасын сорилгын талаар эцэг эх, багш, сурагчдын асуудаг асуултууд: хэн, хэзээ, хэрхэн оролцох.",
};

/**
 * A question without an answer stays hidden until the organiser confirms one.
 */
const faqs: { q: string; a?: ReactNode }[] = [
  {
    q: "Бебрас гэж юу вэ?",
    a: (
      <p>
        Бебрас нь сурагчдын логик болон тооцоолох сэтгэлгээг хөгжүүлэх олон
        улсын сорилго юм. <Link href="/about">Дэлгэрэнгүй</Link>
      </p>
    ),
  },
  {
    q: "Хэн оролцож болох вэ?",
    a: (
      <p>
        1–12 дугаар ангийн сурагчид өөрийн ангийн ангиллаар оролцоно.{" "}
        <Link href="/contest">Ангилалтай танилцах</Link>
      </p>
    ),
  },
  {
    q: "Программчлалын мэдлэг шаардах уу?",
    a: <p>Үгүй. Логикоор сэтгэж бодлого бодно.</p>,
  },
  {
    q: "Сорилго хэзээ болох вэ?",
    a: (
      <p>
        {schedule.sentence} <Link href="/register">Бүртгэл</Link>
      </p>
    ),
  },
  {
    q: "Хэрхэн бүртгүүлэх вэ?",
    a: (
      <p>
        Сурагчид сургууль, багшаараа дамжуулан бүртгүүлнэ.{" "}
        <Link href="/register">Бүртгэл</Link>
      </p>
    ),
  },
  { q: "Хаана, юугаар бодох вэ?" },
  { q: "Оролцох хураамжтай юу?" },
  {
    q: "Бодлогын тоо, хугацаа, үнэлгээ, шагнал ямар байх вэ?",
    a: (
      <p>
        Бодлогын тоо, хугацаа, үнэлгээ, шагналын мэдээллийг Монголын батлагдсан
        журмаар нийтэлнэ.
      </p>
    ),
  },
  { q: "Сорилгын дүнг хэзээ, хэрхэн мэдээлэх вэ?" },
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
        Тийм. Монгол Улс 2026 оноос Бебрасын сорилгод оролцох эрхтэй болсон.
      </p>
    ),
  },
];

export default function FaqPage() {
  return (
    <>
      <PageBand
        title="Түгээмэл асуулт"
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
