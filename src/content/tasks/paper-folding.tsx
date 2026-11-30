import { Figure } from "@/components/ui/figure";

import type { Task } from "./types";

export const paperFolding: Task = {
  slug: "paper-folding",
  title: "Цаас нугалах",
  original: "Paper Folding",
  group: "seniors",
  difficulty: "medium",
  topics: ["ALG", "INF"],
  icon: {
    src: "/tasks/paper-folding/icon.jpg",
    width: 110,
    height: 110,
    alt: "Нугалсан цаас",
  },
  body: (
    <>
      <p>
        Минж цаас нугалах програмчлалын хэл зохиожээ. Энэ хэлээр шулуун талтай
        ямар ч цаасыг хэрхэн нугалахыг тайлбарлаж болно. Хэлний нэг тушаал нь{" "}
        <code>fold</code> (нугалах). <code>e = fold(a, b)</code> гэвэл: цаасыг{" "}
        <code>a</code> тал нь <code>b</code> тал дээр бүрэн давхцахаар нугална.
      </p>
      <p>
        Ингэхэд шинэ тал буюу нугалаас үүснэ. Энэ шугамыг <code>e</code> гэж
        нэрлэнэ. Жишээ:
      </p>
      <Figure
        scale={1}
        image={{
          src: "/tasks/paper-folding/example.png",
          width: 700,
          height: 200,
          alt: "Тэгш өнцөгт цаас: зүүн тал a, дээд тал b, баруун тал c, доод тал d. e = fold(a, b): зүүн тал дээд тал дээр буухаар нугалахад гурвалжин үүсч, нугалаас нь e болно. f = fold(a, e): гурвалжин дахин нугалагдана.",
        }}
      />
      <p>
        Нугалах үед цаас ширээн дээрээ хэвээр байна. Мөн <code>b</code> талын
        урт <code>a</code> талын уртаас хоёр дахин их гэдгийг анхаараарай.
      </p>
      <p>Дараах гурван тушаалыг гүйцэтгэжээ:</p>
      <p>
        <code>e = fold(c, a); f = fold(c, d); g = fold(a, f)</code>
      </p>
    </>
  ),
  question:
    "Эдгээр тушаалын дараа (a, b, c, d) тэгш өнцөгт цаас ямар харагдах вэ?",
  optionPictures: [
    {
      key: "A",
      image: {
        src: "/tasks/paper-folding/option-a.png",
        width: 165,
        height: 155,
        alt: "A: дөрвөлжин болсон цаас, зүүн талд нэг улаан гурвалжин.",
      },
    },
    {
      key: "B",
      image: {
        src: "/tasks/paper-folding/option-b.png",
        width: 165,
        height: 155,
        alt: "B: дөрвөлжин болсон цаас, зүүн талд хоёр улаан гурвалжин.",
      },
    },
    {
      key: "C",
      image: {
        src: "/tasks/paper-folding/option-c.png",
        width: 166,
        height: 155,
        alt: "C: гурвалжин болсон цаас, баруун талд нарийн улаан гурвалжин.",
      },
    },
    {
      key: "D",
      image: {
        src: "/tasks/paper-folding/option-d.png",
        width: 168,
        height: 155,
        alt: "D: гурвалжин болсон цаас, дунд хэсэгт нь улаан гурвалжин.",
      },
    },
  ],
  answer: { key: "A", text: "Эхний зураг" },
  solution: (
    <>
      <p>Нугалах үйлдлийг алхам алхмаар харуулав:</p>
      <Figure
        scale={0.85}
        image={{
          src: "/tasks/paper-folding/solution.png",
          width: 860,
          height: 235,
          alt: "Тэгш өнцөгт цаас. e = fold(c, a): баруун тал зүүн тал дээр нугалагдаж дөрвөлжин болно. f = fold(c, d): диагональ дагуу нугална. g = fold(a, f): зүүн тал f нугалаас дээр нугалагдана.",
        }}
      />
    </>
  ),
  informatics: (
    <p>
      Функц бол програмчлалын чухал ойлголт. Функц дуудах нь ямар нэг үйлдлийн
      эхлэл гэж үздэг. Програмистууд ингэж хэлдэг: функц хэдэн параметр хүлээн
      авч (энд хоёр тал), өгөгдөл боловсруулж, объект буцаана (энд нугалаас).
      Энэ нь математик дахь функцийн ойлголтоос ялгаатай.
    </p>
  ),
};
