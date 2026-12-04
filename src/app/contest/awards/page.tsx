import type { Metadata } from "next";
import Link from "next/link";

import { SectionPage } from "@/components/section/section-page";

export const metadata: Metadata = {
  title: "Шагнал, урамшуулал",
  description: "Монголын Бебрасын сорилгын шагнал, урамшуулал.",
};

export default function AwardsPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/awards"
      title="Шагнал, урамшуулал"
      lead="Монголын батлагдсан шагналын журмыг нийтэлнэ."
    >
      <div className="prose-mn">
        <p>
          Асуулт байвал <Link href="/contact">бидэнтэй холбогдоорой</Link>.
        </p>
      </div>
    </SectionPage>
  );
}
