import type { Metadata } from "next";
import Link from "next/link";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { contact } from "@/config/contact";

export const metadata: Metadata = {
  title: "Холбоо барих",
  description: "Монгол дахь болон олон улсын Бебрасын холбоо барих мэдээлэл.",
};

export default function ContactPage() {
  const hasDetails = Boolean(contact.email || contact.phone || contact.address);

  return (
    <>
      <PageBand
        title="Холбоо барих"
        lead="Бебрас сорилгын талаар асуух зүйл байвал бидэнтэй холбогдоорой."
      />
      <Container className="grid gap-10 pt-10 md:grid-cols-2 md:gap-16">
        <section aria-labelledby="mn-contact">
          <h2 id="mn-contact" className="text-[1.625rem] font-semibold">
            Монголд
          </h2>
          <dl className="mt-4 space-y-4">
            <Item label="Үндэсний зохион байгуулагч">
              {contact.organizerMn}
              <span className="block text-base text-ink-soft">
                {contact.organizerEn}
              </span>
            </Item>
            <Item label="Холбоо барих хүн">{contact.person}</Item>
            {contact.email && (
              <Item label="И-мэйл">
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sky underline underline-offset-4"
                >
                  {contact.email}
                </a>
              </Item>
            )}
            {contact.phone && <Item label="Утас">{contact.phone}</Item>}
            {contact.address && <Item label="Хаяг">{contact.address}</Item>}
          </dl>
          {!hasDetails && (
            <p className="mt-5 max-w-[46ch] rounded-2xl bg-mist p-5 text-base">
              Утас, и-мэйл, хаягийг удахгүй нэмнэ. Тэр хүртэл сорилгын тухай
              мэдээллийг{" "}
              <Link
                href="/faq"
                className="text-sky underline underline-offset-4"
              >
                Асуулт хариулт
              </Link>{" "}
              хэсгээс уншаарай.
            </p>
          )}
        </section>

        <section aria-labelledby="intl-contact">
          <h2 id="intl-contact" className="text-[1.625rem] font-semibold">
            Олон улсын Бебрас
          </h2>
          <dl className="mt-4 space-y-4">
            <Item label="И-мэйл">
              <a
                href="mailto:mail@bebras.org"
                className="text-sky underline underline-offset-4"
              >
                mail@bebras.org
              </a>
            </Item>
            <Item label="Бебрасын элч">
              Профессор Валентина Дагиене
              <br />
              Вильнюсийн их сургууль
              <br />
              Akademijos str. 4, 08663 Vilnius, Lithuania
            </Item>
            <Item label="Вэб сайт">
              <a
                href="https://www.bebras.org"
                className="text-sky underline underline-offset-4"
              >
                bebras.org
              </a>
            </Item>
          </dl>
          <p className="mt-6 max-w-[46ch] text-base text-ink-soft">
            Бусад орны Бебрас зохион байгуулагчийн сайтыг{" "}
            <Link
              href="/about/countries"
              className="text-sky underline underline-offset-4"
            >
              Оролцогч орнууд
            </Link>{" "}
            хуудаснаас олно уу.
          </p>
        </section>
      </Container>
    </>
  );
}

function Item({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="font-display text-base font-medium text-ink-soft">
        {label}
      </dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}
