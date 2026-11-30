/**
 * The six age groups suggested by the Bebras community
 * (bebras.org/structure-of-a-challenge), mapped onto Mongolian school grades.
 * Grade colours run warm to cool, youngest to oldest (see DESIGN.md).
 */
export type GroupId =
  "pre-primary" | "primary" | "benjamins" | "cadets" | "juniors" | "seniors";

export type AgeGroup = {
  id: GroupId;
  /** Roman numeral used by bebras.org ("I group" … "VI group"). */
  numeral: string;
  /** International name, kept in Latin letters as kangaroo.mn does. */
  name: string;
  /** Grade range, e.g. "1–2". */
  grades: string;
  /** Ages from bebras.org. */
  ages: string;
  /** Short, plain description for kids and parents. */
  about: string;
  /** Tailwind classes for the grade colour (background + readable text). */
  tone: string;
  /** Tailwind ring class in the grade colour. */
  ring: string;
  /** Text colour that reads on white, for small marks. */
  ink: string;
};

export const ageGroups: AgeGroup[] = [
  {
    id: "pre-primary",
    numeral: "I",
    name: "Pre-Primary",
    grades: "1–2",
    ages: "5–8 нас",
    about: "Зураг, өнгө, хэлбэр харьцуулж бодно. Унших зүйл бага.",
    tone: "bg-grade-1 text-ink",
    ring: "ring-grade-1",
    ink: "text-[#8a6500]",
  },
  {
    id: "primary",
    numeral: "II",
    name: "Primary",
    grades: "3–4",
    ages: "8–10 нас",
    about: "Энгийн дүрэм, дараалал, тушаалаар бодно.",
    tone: "bg-grade-2 text-ink",
    ring: "ring-grade-2",
    ink: "text-beaver-dark",
  },
  {
    id: "benjamins",
    numeral: "III",
    name: "Benjamins",
    grades: "5–6",
    ages: "10–12 нас",
    about: "Шийдвэрийн мод, програм, өгөгдлийн загвартай танилцана.",
    tone: "bg-grade-3 text-paper",
    ring: "ring-grade-3",
    ink: "text-grade-3",
  },
  {
    id: "cadets",
    numeral: "IV",
    name: "Cadets",
    grades: "7–8",
    ages: "12–14 нас",
    about: "Олон алхамтай бодлого, хамгийн богино зам, зэрэгцээ ажил.",
    tone: "bg-grade-4 text-paper",
    ring: "ring-grade-4",
    ink: "text-grade-4",
  },
  {
    id: "juniors",
    numeral: "V",
    name: "Juniors",
    grades: "9–10",
    ages: "14–16 нас",
    about: "Граф, автомат, тоглоомын стратеги, мэдээллийн аюулгүй байдал.",
    tone: "bg-grade-5 text-paper",
    ring: "ring-grade-5",
    ink: "text-grade-5",
  },
  {
    id: "seniors",
    numeral: "VI",
    name: "Seniors",
    grades: "11–12",
    ages: "16–19 нас",
    about: "Функц, програмчлалын хэлний санаа, хийсвэр загвар.",
    tone: "bg-grade-6 text-paper",
    ring: "ring-grade-6",
    ink: "text-ink",
  },
];

export function getGroup(id: GroupId): AgeGroup {
  const group = ageGroups.find((g) => g.id === id);
  if (!group) throw new Error(`Unknown age group: ${id}`);
  return group;
}

/** "5–6-р анги" */
export function gradeLabel(group: AgeGroup) {
  return `${group.grades}-р анги`;
}
