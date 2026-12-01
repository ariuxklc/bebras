import type { Metadata } from "next";
import Link from "next/link";

import { PageBand } from "@/components/section/page-band";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { registration } from "@/config/registration";

export const metadata: Metadata = {
  title: "Бүртгэл",
  description: "Бебрас сорилгын бүртгэл.",
};

export default function RegisterPage() {
  const open = Boolean(registration.url);
  const { opens, closes, contest } = registration;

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
          {(opens || closes || contest) && (
            <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-3">
              {opens && <DateItem label="Бүртгэл нээгдэх">{opens}</DateItem>}
              {closes && <DateItem label="Бүртгэл хаагдах">{closes}</DateItem>}
              {contest && <DateItem label="Сорилго">{contest}</DateItem>}
            </dl>
          )}
          {open ? (
            <a
              href={registration.url}
              className={buttonVariants({ className: "mt-5" })}
            >
              Бүртгүүлэх
            </a>
          ) : (
            <p className="mt-4 max-w-[56ch]">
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
      </Container>
    </>
  );
}

function DateItem({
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
      <dd className="mt-0.5 font-display text-lg font-semibold whitespace-nowrap">
        {children}
      </dd>
    </div>
  );
}
