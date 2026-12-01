import {
  PasswordMachine,
  PasswordRules,
} from "@/components/tasks/diagrams/password-machine";
import { DiagramFrame } from "@/components/ui/figure";

import type { Task } from "./types";

export const passwordMachine: Task = {
  slug: "password-machine",
  title: "Нууц үгийн машин",
  original: "Password machine",
  group: "juniors",
  difficulty: "medium",
  topics: ["INF"],
  icon: {
    src: "/tasks/password-machine/icon.jpg",
    width: 110,
    height: 110,
    alt: "Нууц үгийн машин",
  },
  layout: { pictureMax: "calc(100svh - 31rem)" },
  body: (
    <>
      <p>
        Сургуулийн компьютерийн өрөөнд минжнүүд бүртгэлдээ шинэ нууц үг
        тохируулах ёстой. Тэд латин цагаан толгойн жижиг, том үсэг, 0-ээс 9
        хүртэлх цифр ашиглаж болно. Нууц үг хүлээн зөвшөөрөгдөхийн тулд тодорхой
        дараалалтай байх ёстой.
      </p>
      <ul>
        <li>
          <code>A-Z</code>: аль ч том үсэг
        </li>
        <li>
          <code>0-9</code>: аль ч цифр
        </li>
        <li>
          <code>a-z</code>: аль ч жижиг үсэг
        </li>
      </ul>
      <p>Нууц үгийг хүлээн зөвшөөрөх тодорхой дүрэм бий:</p>
      <DiagramFrame>
        <PasswordRules />
      </DiagramFrame>
      <ul>
        <li>
          <strong>Гогцоо</strong> (зүүн талын зураг) дээр үсэг, цифрийг дурын
          тоогоор, олон удаа ашиглаж болно. Энэ гогцоонд тэг, нэг эсвэл түүнээс
          олон том үсэг бичиж болно.
        </li>
        <li>
          <strong>Сум</strong> (баруун талын зураг) яг нэг үсэг эсвэл цифр
          шаарддаг. Энэ сум нэг жижиг үсэг шаардана.
        </li>
      </ul>
      <DiagramFrame scroll>
        <PasswordMachine />
      </DiagramFrame>
    </>
  ),
  question: "Аль нууц үгийг машин хүлээн зөвшөөрөхгүй вэ?",
  options: [
    { key: "A", content: <code>123aNNa</code> },
    { key: "B", content: <code>Peter3ABCd</code> },
    { key: "C", content: <code>2010Beaver4EVEr</code> },
    { key: "D", content: <code>bENNOZzz</code> },
  ],
  answer: { key: "D", text: <code>bENNOZzz</code> },
  solution: (
    <>
      <p>
        <code>bENNOZzz</code> нууц үгийг машин хүлээн зөвшөөрөхгүй. Энэ нь том
        үсгийн араас хоёр жижиг үсгээр төгсдөг. Машин сүүлийн том үсгийн дараа
        ганцхан жижиг үсэг зөвшөөрдөг.
      </p>
      <p>
        <code>123aNNa</code>, <code>Peter3ABCd</code>,{" "}
        <code>2010Beaver4EVEr</code> гурвыг машин зөвшөөрнө.
      </p>
    </>
  ),
  informatics: (
    <p>
      Хийсвэр машин бол компьютерийн техник болон програм хангамжийн онолын
      загвар юм. Түүний зураг нь компьютер, програмууд оролтын өгөгдлийг хэрхэн
      боловсруулдгийг төсөөлж, ойлгох сайн арга. Мөн дүрмүүдийг нүдэнд
      харагдахуйц болгодог. Ийм машиныг информатикт төгсгөлөг автомат гэж
      нэрлэдэг.
    </p>
  ),
};
