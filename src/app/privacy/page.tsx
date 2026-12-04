import type { Metadata } from "next";
import Link from "next/link";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Нууцлалын бодлого",
  description: "Бебрас Монгол сайт хувийн мэдээлэл цуглуулдаггүй.",
};

/**
 * Privacy policy (WP1.2 C-03). It states only how this site works; the
 * organiser approves the wording before launch.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageBand
        title="Нууцлалын бодлого"
        lead="Энэ сайт хувийн мэдээлэл цуглуулдаггүй."
      />
      <Container className="pt-10">
        <div className="prose-mn">
          <p>
            Сайтад бүртгэл, нэвтрэх хэсэг, бөглөх маягт байхгүй. Таны нэр, утас,
            и-мэйлийг асуудаггүй.
          </p>
          <p>
            Жишээ бодлогын хариултыг таны төхөөрөмж дээр шалгадаг. Сонгосон
            хариулт хаашаа ч илгээгддэггүй.
          </p>
          <p>
            Хуудсыг хэдэн удаа үзсэнийг Vercel Web Analytics нийт тоогоор
            тоолдог. Энэ нь күүки (cookie) ашигладаггүй, хэрэглэгчийг хувь
            хүнээр нь ялгаж танихгүй.
          </p>
          <p>
            Асуулт байвал <Link href="/contact">бидэнтэй холбогдоорой</Link>.
          </p>
        </div>
      </Container>
    </>
  );
}
