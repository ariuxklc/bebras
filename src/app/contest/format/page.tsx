import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { schedule } from "@/config/registration";

export const metadata: Metadata = {
  title: "Сорилгын бүтэц",
  description: "Монголын Бебрасын сорилгын хуваарь, шат, бодлогын түвшин.",
};

export default function FormatPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/format"
      title="Сорилгын бүтэц"
      lead="Монголын сорилгын хэлбэр, байршил, хугацааг бүртгэлийн мэдээлэлд нийтэлнэ."
    >
      <div className="prose-mn">
        <h2>Сорилгын хуваарь</h2>
        <ul>
          <li>
            Бүртгэл:{" "}
            <span className="whitespace-nowrap">{schedule.registration}</span>
          </li>
          <li>
            Монголын сорилго:{" "}
            <span className="whitespace-nowrap">{schedule.contest}</span>
          </li>
        </ul>

        <h2>Шат, оролцооны нөхцөл</h2>
        <p>Монголд мөрдөх шат, оролцооны нөхцөлийг журамд тусгана.</p>

        <h2>Бодлого</h2>
        <p>Хялбар, дунд, хүнд түвшний бодлого.</p>
        <p>
          Ангилал бүрийн бодлогын тоо, хугацаа, хариултын хэлбэрийг батлагдсан
          журмаар мэдээлнэ.
        </p>
      </div>
    </SectionPage>
  );
}
