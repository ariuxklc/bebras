import type { Metadata } from "next";
import Link from "next/link";

import { PageBand } from "@/components/section/page-band";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { registration } from "@/config/registration";

export const metadata: Metadata = {
  title: "Бүртгэл",
  description:
    "Бебрас сорилгод хэрхэн бүртгүүлэх вэ: багш, сурагч, эцэг эхчүүдэд зориулсан заавар.",
};

/** How a school takes part, from sign-up to certificate. A real sequence. */
const steps = [
  "Зохицуулагч багш сургуулиа бүртгүүлнэ.",
  "Багш сурагчдаа нэмж, тус бүрт нэвтрэх нэр, нууц үг өгнө.",
  "11-р сарын Бебрас долоо хоногт сурагчид хичээл дээрээ бодлого бодно.",
  "Хариуг компьютер шалгаж, сурагчид дүн, сертификатаа авна.",
];

export default function RegisterPage() {
  const open = Boolean(registration.url);

  return (
    <>
      <PageBand
        title="Бүртгэл"
        lead="Бебрас сорилгод сурагчид сургуулиараа, багшаараа дамжуулан оролцдог."
      />
      <Container className="pt-10">
        <section
          aria-labelledby="status"
          className="max-w-[44rem] rounded-2xl bg-gold-soft p-5 sm:p-7"
        >
          <h2 id="status" className="text-[1.5rem] font-semibold">
            {open ? "Бүртгэл нээлттэй" : "Бүртгэл удахгүй нээгдэнэ"}
          </h2>
          {open ? (
            <>
              {(registration.opens || registration.closes) && (
                <p className="mt-2">
                  {registration.opens && <>Нээгдэх: {registration.opens}. </>}
                  {registration.closes && <>Хаагдах: {registration.closes}.</>}
                </p>
              )}
              <a
                href={registration.url}
                className={buttonVariants({ className: "mt-5" })}
              >
                Бүртгүүлэх
              </a>
            </>
          ) : (
            <p className="mt-2 max-w-[56ch]">
              Монголын бүртгэл нээгдмэгц энд «Бүртгүүлэх» товч гарч ирнэ. Асуух
              зүйл байвал{" "}
              <Link
                href="/contact"
                className="text-sky underline underline-offset-4"
              >
                зохион байгуулагчтай холбогдоорой
              </Link>
              .
            </p>
          )}
        </section>

        <div className="prose-mn mt-12">
          <h2>Багш нарт</h2>
          <p>
            Сургууль сорилгод зохицуулагч багшаараа дамжуулан оролцдог.
            Зохицуулагч багш сургуулиа бүртгүүлж, сурагчдаа нэмж, сорилгын үеэр
            хянадаг. Тэр бусад багшийг нэмж болох бөгөөд багш бүр өөрийн ангиа
            удирдана.
          </p>
          <p>
            Сорилго хичээлийн 40–55 минут үргэлжилнэ. Сурагч бүрт компьютер
            эсвэл таблет хэрэгтэй.
          </p>

          <h2>Сурагчдад</h2>
          <p>
            Өөрөө бүртгүүлэх боломжгүй: сорилго сургууль дээр, багшийн хяналтан
            дор явагддаг.
          </p>
          <ul>
            <li>
              Сургууль чинь оролцдог бол багш чинь чамайг бүртгэж, нэвтрэх нэр,
              нууц үг өгнө.
            </li>
            <li>
              Сургууль чинь оролцдоггүй бол энэ сайтыг багшдаа үзүүлээд
              бүртгүүлэхийг хүсээрэй.
            </li>
            <li>
              Дасгал хийхэд бүртгэл хэрэггүй:{" "}
              <Link href="/tasks">жишээ бодлогуудыг</Link> хүссэн үедээ
              бодоорой.
            </li>
          </ul>

          <h2>Эцэг эхчүүдэд</h2>
          <p>
            Хүүхдийнхээ сургуулийн багшаас Бебраст оролцох эсэхийг асуугаарай.
            Гэрээр суралцдаг хүүхэд оролцох боломжийн талаар{" "}
            <Link href="/contact">зохион байгуулагчтай</Link> холбогдоно уу.
          </p>

          <h2>Бүртгэлээс сертификат хүртэл</h2>
          <ol>
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="text-base text-ink-soft">
            Энэ дарааллыг бусад орны Бебрас сайтуудаас (Их Британи, АНУ гэх мэт)
            авав. Монголын нарийн журмыг үндэсний зохион байгуулагч зарлана.
          </p>
        </div>
      </Container>
    </>
  );
}
