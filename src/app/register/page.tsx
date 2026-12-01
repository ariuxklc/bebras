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
      </Container>
    </>
  );
}
