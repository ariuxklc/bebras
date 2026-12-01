import { RobotCompass, RobotSolution } from "@/components/tasks/diagrams/robot";
import { DiagramFrame, Figure } from "@/components/ui/figure";

import type { Task } from "./types";

export const sphericalRobot: Task = {
  slug: "spherical-robot",
  title: "Бөмбөлөг робот",
  original: "Spherical robot",
  group: "benjamins",
  difficulty: "medium",
  icon: {
    src: "/tasks/spherical-robot/icon.png",
    width: 129,
    height: 132,
    alt: "Улаан бөмбөлөг",
  },
  layout: { right: [3, 4], question: "left" },
  body: (
    <>
      <p>
        Минжбөмбөлөг бол алсын удирдлагатай тоглоом. Энэ нь чиглэлийн дөрвөн
        тушаалыг ойлгодог:
      </p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <DiagramFrame className="w-fit">
          <RobotCompass />
        </DiagramFrame>
        <ul>
          <li>
            <strong>Х</strong>: хойд зүг
          </li>
          <li>
            <strong>Ө</strong>: өмнөд зүг
          </li>
          <li>
            <strong>З</strong>: зүүн зүг
          </li>
          <li>
            <strong>Б</strong>: баруун зүг
          </li>
        </ul>
      </div>
      <p>
        Минжбөмбөлөг цагаан нүдэн дээр очвол нэг давхар доошоо унана. Хүрээнээс
        гаргах тушаалыг Минжбөмбөлөг үл тоомсорлоно.
      </p>
      <Figure
        scale={1}
        image={{
          src: "/tasks/spherical-robot/tower.png",
          width: 228,
          height: 483,
          alt: "Тунгалаг цамхаг. Давхар бүр 2×2 нүдтэй: саарал нүд бол шал, цагаан нүд бол нүх. Улаан бөмбөлөг дээд талын давхарт байна. Хамгийн доод давхрын нэг нүд улаан: энэ бол зорилго.",
        }}
      />
      <p>Дээрх зурагт Минжбөмбөлөг хаана байгааг хараарай.</p>
    </>
  ),
  question:
    "Аль тушаалын жагсаалт Минжбөмбөлгийг зорилго (улаан нүд) дээр хүргэх вэ?",
  options: [
    { key: "A", content: "З, Б, Х, Б, Б" },
    { key: "B", content: "З, Б, Х, З, Ө, Б" },
    { key: "C", content: "З, Б, З, Х, Ө, Б" },
    { key: "D", content: "З, Х, Б, Ө, Х, З, Б" },
  ],
  answer: { key: "D", text: "З, Х, Б, Ө, Х, З, Б" },
  solution: (
    <>
      <p>
        Хариулт бүрээр Минжбөмбөлөг хаашаа явахыг давхар давхраар нь харуулав.
      </p>
      <RobotSolution />
    </>
  ),
  informatics: (
    <p>
      Компьютерийн програм бол боломжит тушаалуудаас бүрдсэн дараалал юм. Энэ
      бодлогод Х, Ө, З, Б гэсэн дөрөвхөн тушаалтай маш энгийн програмчлалын хэл
      дээр програм бичих шаардлагатай. Энэ нь програмчлалын олон хэлний чухал
      нэг санаа болох дараалсан гүйцэтгэлийг таниулдаг: тушаалуудыг нэгийн дараа
      нөгөөг нь дарааллаар нь гүйцэтгэнэ.
    </p>
  ),
};
